import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AppComponent } from 'src/app/app.component';
import { environment } from 'src/environments/environment';
import Appointment from 'src/model/appointment';

/**
 * @author Jannis Umbach
 * @description
 * Used to display a calendar on the overview page with the appointments of the current week.
 */

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss'],
})

/**
 * @module components/calendar/CalendarComponent
 */
export class CalendarComponent implements OnInit {
  calendarListEntries: Appointment[] = [];
  appointments: Appointment[] = [];
  listSize: number = 1;
  displayedCalendarColumns: string[] = ['date', 'description', 'pad'];

  /**
   *
   * @param appComponent instance of the AppComponent to get access to global functions
   * @param httpClient HttpClient to send requests to the backend
   */
  constructor(private appComponent: AppComponent, private httpClient: HttpClient) {}

  /**
   * @description
   * Is called when the component is initialized. Sets an event listener for orientation changes and calls the function to set the column-titles.
   * Also the appointments are loaded from the backend.
   */
  ngOnInit(): void {
    this.calendarListEntries = [new Appointment()];
    screen.orientation.addEventListener('change', (event) => {
      setTimeout(() => {
        this.setColumns();
        this.fillAppointmentList(this.appointments);
      });
    });

    this.setColumns();
    this.getAppointments();
  }

  /**
   * @description
   * Sets the column-titles based on the screen size.
   */
  setColumns() {
    if (window.innerWidth <= 600) {
      this.displayedCalendarColumns = ['date', 'description'];
    } else {
      this.displayedCalendarColumns = ['date', 'description', 'pad'];
    }
  }

  /**
   *
   * @param answer the appointments to fill the list with
   * @description
   * Fills the list with the appointments. If the list is not full, empty appointments are added to the list.
   */
  fillAppointmentList(answer: Appointment[]) {
    this.appointments = answer;
    const list: Appointment[] = [];
    for (let appointment of answer) {
      list.push(appointment);
    }
    this.computeListSize();
    const size: number = list.length;
    if (size < this.listSize) {
      for (let i = 0; i < this.listSize - size; i++) {
        list.push(new Appointment());
      }
    }
    this.calendarListEntries = list;
  }

  /**
   *
   * @description
   * Sends a request to the backend to get all calendar entrys of the current fire brigade.
   * The answer is filtered for the current week and the result is passed to a function to fill the list.
   */
  getAppointments() {
    this.httpClient
      .get<Appointment[]>(environment.baseurl + 'calendar/' + this.appComponent.getFireBrigadeId())
      .subscribe({
        next: (answer) => {
          const filteredAnswer = answer.filter((item) => this.isDateInCurrentWeek(item.date));
          this.fillAppointmentList(filteredAnswer);
        },
        error: (error) => console.log('Error in get appointments', `${JSON.stringify(error, null, 3)}`),
      });
  }

  /**
   *
   * @param date date to check if it is in the current week
   * @returns true if the date is in the current week, false if not
   * @description
   * Checks if the given date is in the current week.
   */
  isDateInCurrentWeek(date: string): Boolean {
    const monday = this.getMonday(new Date().toDateString());
    const sunday = new Date(monday);
    monday.setHours(0, 0, 0, 0);
    sunday.setDate(sunday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);
    return new Date(date) >= monday && new Date(date) <= sunday;
  }

  /**
   *
   * @param d date to get the monday of
   * @returns Date object (=monday) of the week of the given date
   * @description
   * Returns the monday of the given date.
   */
  getMonday(d: string) {
    let date = new Date(d);
    let day = date.getDay(),
      diff = date.getDate() - day + (day == 0 ? -6 : 1); // adjust when day is sunday
    return new Date(date.setDate(diff));
  }

  /**
   *
   * @param date input date as a string in the format yyyy-mm-ddThh:mm
   * @returns a formatted string of the given date
   * @description
   * Returns the day of the week of the given date.
   */
  getDateString(date: string) {
    const datePart: string = date.split('T')[0];
    return (
      datePart.split('-')[2] +
      '.' +
      datePart.split('-')[1] +
      '.' +
      datePart.split('-')[0] +
      ', ' +
      date.split('T')[1] +
      ' Uhr'
    );
  }

  /**
   *
   * @param appointment appointment to check if it is in the past
   * @returns true if the appointment is in the past, false if not
   * @description
   * Checks if the given appointment is in the past.
   */
  isOldDate(appointment: Appointment): boolean {
    return new Date(appointment.date).getTime() < Date.now();
  }

  /**
   * @description
   * Computes the size of the list based on the container size and the size of the items of the calendar.
   */
  computeListSize() {
    const height: number = Math.floor(document.getElementsByClassName('table-wrapper-calendar').item(0)?.clientHeight!);
    const headerHeight: number = Math.floor(
      document.getElementsByClassName('list-header-calendar').item(0)?.clientHeight!
    );
    const itemHeight: number = Math.floor(document.getElementsByClassName('list-item-calendar').item(0)?.clientHeight!);
    this.listSize = Math.floor((height - headerHeight) / itemHeight);
  }
}
