import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CalendarService } from './calendar.service';
import PostAppointmentDto from './postAppointmentDto';
import Appointment from './appointment.entity';

@Controller('calendar')
export class CalendarController {
  constructor(private readonly calendarService: CalendarService) {}

  @Get(':id')
  async getAppointments(@Param('id') fireBrigadeId: string): Promise<Appointment[]> {
    return await this.calendarService.findAll(fireBrigadeId);
  }

  @Post(':id')
  async postAppointment(@Param('id') fireBrigadeId: string, @Body() dto: PostAppointmentDto) {
    return await this.calendarService.createAppointment(fireBrigadeId, dto);
  }
}
