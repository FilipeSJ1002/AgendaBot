import { EventsService } from './events.service';
import { CreateEventDto } from './dto/eventsDto';
export declare class EventsController {
    private eventsService;
    constructor(eventsService: EventsService);
    create(body: CreateEventDto): Promise<import("mongoose").Document<unknown, {}, import("./schema/events.schema").EventsDocument> & import("./schema/events.schema").Events & import("mongoose").Document<unknown, any, any> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findByChatId(chatId: number): Promise<(import("mongoose").Document<unknown, {}, import("./schema/events.schema").EventsDocument> & import("./schema/events.schema").Events & import("mongoose").Document<unknown, any, any> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schema/events.schema").EventsDocument> & import("./schema/events.schema").Events & import("mongoose").Document<unknown, any, any> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    update(id: string, body: CreateEventDto): Promise<import("mongoose").Document<unknown, {}, import("./schema/events.schema").EventsDocument> & import("./schema/events.schema").Events & import("mongoose").Document<unknown, any, any> & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    delete(id: string): Promise<void>;
}
