// schema/events.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EventsDocument = Events & Document;

@Schema({ timestamps: true })
export class Events {
  @Prop({ required: true, type: Number })
  chatId: number;

  @Prop({ required: true })
  message: string;

  @Prop({ required: true })
  date: Date;
}

export const EventsSchema = SchemaFactory.createForClass(Events);

