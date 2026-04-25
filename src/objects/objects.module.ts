import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ObjectsService } from './objects.service';
import { ObjectsController } from './objects.controller';
import { HeyamaObject, HeyamaObjectSchema } from './object.schema';
import { SupabaseService } from '../utils/supabase.service';
import { ObjectsGateway } from './objects.gateway';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: HeyamaObject.name, schema: HeyamaObjectSchema },
    ]),
  ],
  controllers: [ObjectsController],
  providers: [ObjectsService, SupabaseService, ObjectsGateway],
})
export class ObjectsModule {}
