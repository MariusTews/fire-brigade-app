export default class Appointment {
  appointmentId!: string;
  date!: string;
  description!: string;
  showInDistrict!: boolean;

  // references
  calendar!: string;
}
