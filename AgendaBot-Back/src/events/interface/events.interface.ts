// events.interface.ts
import { Events } from '../schema/events.schema';
import { CreateEventDto } from '../dto/eventsDto';

export interface IEventsService {
  create(eventDto: CreateEventDto): Promise<Events>;
  findByChatId(chatId: number): Promise<Events[]>;
  findOne(id: string): Promise<Events>;
  update(id: string, eventDto: CreateEventDto): Promise<Events>;
  delete(id: string): Promise<void>;
}
