import { Module } from '@nestjs/common';
import { CalendarController } from './calendar.controller';
import { CalendarService } from './calendar.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import Calendar from './calendar.entity';
import Appointment from './appointment.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Calendar, Appointment])
  ],
  providers: [CalendarService],
  controllers: [CalendarController]
})
export class CalendarModule {}
