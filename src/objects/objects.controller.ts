import { Controller, Get, Post, Body, Param, Delete, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ObjectsService } from './objects.service';
import { SupabaseService } from '../utils/supabase.service';

@Controller('objects')
export class ObjectsController {
  constructor(
    private readonly objectsService: ObjectsService,
    private readonly supabaseService: SupabaseService,
  ) {}

  @Post()
  @UseInterceptors(FileInterceptor('image'))
  async create(
    @Body() body: { title: string; description: string },
    @UploadedFile() file: Express.Multer.File,
  ) {
    console.log('Body received:', body);
    console.log('File received:', file ? file.originalname : 'No file');

    const imageUrl = await this.supabaseService.uploadImage(file);
    console.log('Image uploaded, URL:', imageUrl);
    return this.objectsService.create({
      ...body,
      imageUrl,
    });
  }

  @Get()
  findAll() {
    return this.objectsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.objectsService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.objectsService.remove(id);
  }
}
