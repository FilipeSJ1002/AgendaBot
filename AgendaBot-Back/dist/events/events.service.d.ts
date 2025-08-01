import { Model } from 'mongoose';
import { Events, EventsDocument } from './schema/events.schema';
import { CreateEventDto } from './dto/eventsDto';
export declare class EventsService implements IEventsService {
    private eventModel;
    constructor(eventModel: Model<EventsDocument>);
    create(eventDto: CreateEventDto): Promise<import("mongoose").Document<unknown, {}, EventsDocument> & Events & import("mongoose").Document<unknown, any, any> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findByChatId(chatId: number): Promise<(import("mongoose").Document<unknown, {}, EventsDocument> & Events & import("mongoose").Document<unknown, any, any> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, EventsDocument> & Events & import("mongoose").Document<unknown, any, any> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    update(id: string, eventDto: CreateEventDto): Promise<import("mongoose").Document<unknown, {}, EventsDocument> & Events & import("mongoose").Document<unknown, any, any> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    delete(id: string): Promise<void>;
}
export interface IEventsService {
    create(eventDto: CreateEventDto): Promise<Events>;
    findByChatId(chatId: number): Promise<Events[]>;
    findOne(id: string): Promise<Events>;
    update(id: string, eventDto: CreateEventDto): Promise<Events>;
    delete(id: string): Promise<void>;
}
