import '../env';
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
  private supabase: SupabaseClient;
  private readonly bucketName: string;

  constructor() {
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.SUPABASE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY/SUPABASE_KEY are required');
    }

    this.supabase = createClient(supabaseUrl, supabaseKey);
    this.bucketName = process.env.SUPABASE_BUCKET || 'test';
  }

  async uploadImage(file: Express.Multer.File): Promise<string> {
    if (!file) {
      throw new BadRequestException('Image file is required');
    }

    const safeOriginalName = file.originalname.replace(/[^\w.-]/g, '_');
    const fileName = `${Date.now()}-${safeOriginalName}`;

    const { data, error } = await this.supabase.storage
      .from(this.bucketName)
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
      });

    if (error) {
      console.error('--- ERREUR SUPABASE DETECTEE ---');
      console.error('Code:', error.name);
      console.error('Message:', error.message);
      console.error('Details:', error);
      console.error('--------------------------------');
      throw new InternalServerErrorException(
        `Erreur upload image: ${error.message}`,
      );
    }

    const { data: publicUrlData } = this.supabase.storage
      .from(this.bucketName)
      .getPublicUrl(data.path);

    return publicUrlData.publicUrl;
  }

  async deleteImage(imageUrl?: string): Promise<void> {
    if (!imageUrl) return;

    const publicPathMarker = `/object/public/${this.bucketName}/`;
    const [, filePath] = imageUrl.split(publicPathMarker);

    if (!filePath) {
      console.warn(`Unable to parse Supabase public URL: ${imageUrl}`);
      return;
    }

    const { error } = await this.supabase.storage
      .from(this.bucketName)
      .remove([decodeURIComponent(filePath)]);

    if (error) {
      console.error('--- ERREUR SUPABASE DELETE DETECTEE ---');
      console.error('Message:', error.message);
      console.error('Details:', error);
      console.error('--------------------------------------');
      throw new InternalServerErrorException(
        `Erreur suppression image: ${error.message}`,
      );
    }
  }
}
