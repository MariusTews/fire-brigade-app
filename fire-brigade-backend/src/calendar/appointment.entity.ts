import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import Calendar from "./calendar.entity";

@Entity()
export default class Appointment {
  @PrimaryGeneratedColumn("uuid")
  appointmentId: string;

  @Column()
  date: string;

  @Column()
  description: string;

  @Column()
  showInDistrict: boolean;


  // references

  @ManyToOne(() => Calendar, (calendar) => calendar.appointments)
  calendar: Calendar;
}
