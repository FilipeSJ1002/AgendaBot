import { Document } from "mongoose";
export type EventsDocument = Events & Document;
export declare class Events {
    chatId: number;
    message: string;
    date: Date;
}
export declare const EventsSchema: import("mongoose").Schema<Events, import("mongoose").Model<Events, any, any, any, Document<unknown, any, Events> & Events & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Events, Document<unknown, {}, import("mongoose").FlatRecord<Events>> & import("mongoose").FlatRecord<Events> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
