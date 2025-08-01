// events.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Events, EventsDocument } from './schema/events.schema';
import { CreateEventDto } from './dto/eventsDto';
import { IEventsService } from './interface/events.interface';

@Injectable()
export class EventsService implements IEventsService {
  constructor(
    @InjectModel(Events.name)
    private eventModel: Model<EventsDocument>,
  ) {}

  async create(eventDto: CreateEventDto): Promise<Events> {
    const createdEvent = new this.eventModel(eventDto);
    return createdEvent.save();
  }

  async findByChatId(chatId: number): Promise<Events[]> {
    const events = await this.eventModel.find({ chatId }).exec();
    if (!events || events.length === 0) {
      throw new NotFoundException('Nenhum evento encontrado para este chatId');
    }
    return events;
  }

  async findOne(id: string): Promise<Events> {
    const event = await this.eventModel.findById(id).exec();
    if (!event) {
      throw new NotFoundException('Evento não encontrado');
    }
    return event;
  }

  async update(id: string, eventDto: CreateEventDto): Promise<Events> {
    const updatedEvent = await this.eventModel
      .findByIdAndUpdate(id, eventDto, { new: true })
      .exec();
    if (!updatedEvent) {
      throw new NotFoundException('Evento não encontrado');
    }
    return updatedEvent;
  }

  async delete(id: string): Promise<void> {
    const result = await this.eventModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException('Evento não encontrado');
    }
  }
}
