import FireBrigade from "src/fire-brigade/fireBrigade.entity";
import Appointment from "src/calendar/appointment.entity";
import { Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export default class Calendar {
  @PrimaryGeneratedColumn("uuid")
  calendarId: string;


  // references

  @OneToOne(() => FireBrigade, (fireBrigade) => fireBrigade.calendar)
  fireBrigade: FireBrigade;

  @OneToMany(() => Appointment, (appointment) => appointment.calendar)
  appointments: Appointment[];
}
