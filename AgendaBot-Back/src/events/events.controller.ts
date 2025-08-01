// events.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/eventsDto';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post()
  async create(@Body() body: CreateEventDto) {
    return this.eventsService.create(body);
  }

  @Get(':chatId')
  async findByChatId(@Param('chatId') chatId: string) {
    return this.eventsService.findByChatId(Number(chatId));
  }

  @Get('event/:id')
  async findOne(@Param('id') id: string) {
    return this.eventsService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() body: CreateEventDto) {
    return this.eventsService.update(id, body);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.eventsService.delete(id);
    return { message: 'Evento deletado com sucesso' };
  }
}
