// events.module.ts
import { Module } from '@nestjs/common';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { Events, EventsSchema } from './schema/events.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Events.name,
        schema: EventsSchema,
      },
    ]),
  ],
  exports: [EventsService],
  controllers: [EventsController],
  providers: [EventsService],
})
export class EventsModule {}
