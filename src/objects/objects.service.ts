import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SupabaseService } from '../utils/supabase.service';
import { HeyamaObject } from './object.schema';
import { ObjectsGateway } from './objects.gateway';

@Injectable()
export class ObjectsService {
  constructor(
    @InjectModel(HeyamaObject.name) private objectModel: Model<HeyamaObject>,
    private readonly objectsGateway: ObjectsGateway,
    private readonly supabaseService: SupabaseService,
  ) {}

  async create(createData: any) {
    const newObject = new this.objectModel(createData);
    const savedObject = await newObject.save();

    this.objectsGateway.emitObjectCreated(savedObject);

    return savedObject;
  }

  async findAll() {
    return this.objectModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string) {
    const obj = await this.objectModel.findById(id).exec();
    if (!obj) throw new NotFoundException('Objet non trouve');
    return obj;
  }

  async remove(id: string) {
    const deleted = await this.objectModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException('Objet inexistant');

    await this.supabaseService.deleteImage(deleted.imageUrl);

    return deleted;
  }
}
