import { Injectable } from '@nestjs/common';
import Appointment from './appointment.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import PostAppointmentDto from './postAppointmentDto';
import Calendar from './calendar.entity';
import FireBrigade from 'src/fire-brigade/fireBrigade.entity';

/**
 * @author Marius Tews
 * Service class for all database interactions with the Calendar and Appointment entities.
 */

@Injectable()
export class CalendarService {
  /**
   *
   * @param calendarRepository Repository to interact with Calendar entities.
   * @param appointmentRepository Repository to interact with Appointment entities.
   */
  constructor(
    @InjectRepository(Calendar)
    private calendarRepository: Repository<Calendar>,
    @InjectRepository(Appointment)
    private appointmentRepository: Repository<Appointment>,
  ) {}

  /**
   *
   * @param fireBrigadeId Id of the fire brigade from which all calendar appointments should be returned.
   * @returns All calendar appointments related to the calendar of the corresponding fire brigade. Also returns eligible appointments from fire brigades in the same district.
   */
  async findAll(fireBrigadeId: any): Promise<Appointment[]> {
    const calendars: Calendar[] = await this.calendarRepository.find({
      relations: ['fireBrigade', 'appointments'],
    });
    let appointments: Appointment[] = [];
    let fireBrigade: FireBrigade = null;

    // add all appointments from the corresponding fire brigade
    for (let c of calendars) {
      if (c.fireBrigade.fireBrigadeId === fireBrigadeId) {
        appointments = appointments.concat(c.appointments);
        fireBrigade = c.fireBrigade;
      }
    }

    // delete all appointments which are in the past
    for (let appointment of appointments) {
      if ((Date.now() - new Date(appointment.date).getTime()) / (24 * 60 * 60 * 1000) > 3) {
        await this.appointmentRepository.delete({ appointmentId: appointment.appointmentId });
      }
    }

    // add all appointments from fire brigades in the same district which should be shown in district
    for (let c of calendars) {
      if (
        !(c.fireBrigade.fireBrigadeId === fireBrigadeId) &&
        c.fireBrigade.state === fireBrigade.state &&
        c.fireBrigade.district === fireBrigade.district
      ) {
        let matchingAppointments: Appointment[] = [];
        for (let appointment of c.appointments) {
          if (appointment.showInDistrict) {
            appointment.description = appointment.description + ' (Erstellt von ' + c.fireBrigade.name + ')';
            matchingAppointments.push(appointment);
          }
        }
        appointments = appointments.concat(matchingAppointments);
      }
    }

    return appointments.sort((a, b) => {
      return new Date(a.date).getTime() < new Date(b.date).getTime() ? -1 : 1;
    });
  }

  /**
   * Creates and saves a new calendar appointment.
   * @param fireBrigadeId Id of the fire brigade for which an appointment should be created.
   * @param dto Data transfer object containing all necessary data to create a calendar appointment.
   */
  async createAppointment(fireBrigadeId: any, dto: PostAppointmentDto) {
    const calendars: Calendar[] = await this.calendarRepository.find({ loadRelationIds: true });
    let calendar = null;
    for (let c of calendars) {
      if (c.fireBrigade === fireBrigadeId) {
        calendar = c;
      }
    }
    const appointment = {
      date: dto.date,
      description: dto.description,
      showInDistrict: dto.showInDistrict,
      calendar: calendar,
    };
    await this.appointmentRepository.save(appointment);
  }
}
