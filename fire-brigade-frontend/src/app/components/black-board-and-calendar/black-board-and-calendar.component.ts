import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AppComponent } from 'src/app/app.component';
import AssignEntryDto from 'src/dto/assignEntryDto';
import PostAppointmentDto from 'src/dto/postAppointmentDto';
import PostBlackBoardEntryDto from 'src/dto/postBlackBoardEntryDto';
import { environment } from 'src/environments/environment';
import Appointment from 'src/model/appointment';
import BlackBoardEntry from 'src/model/blackBoardEntry';
import User from 'src/model/user';
import Constants from 'src/util/constants';
import { Buffer } from 'buffer';

/**
 * @author Marius Tews
 * This component provides two functionalities: The black board and the calendar.
 * It consists of a list which displays the black board entries and from which
 * they can be assigned/finished. Furthermore, there is a list which displays all
 * calendar appointments. Below the lists are input areas, from which black board
 * entries and calendar appointments can be added.
 */

@Component({
  selector: 'app-black-board-and-calendar',
  templateUrl: './black-board-and-calendar.component.html',
  styleUrls: ['./black-board-and-calendar.component.css'],
})
/**
 * @module components/black-board-and-calendar/BlackBoardAndCalendarComponent
 */
export class BlackBoardAndCalendarComponent implements OnInit {
  blackBoardListEntries: BlackBoardEntry[] = [];
  entries: BlackBoardEntry[] = [];
  displayedBlackBoardColumns: string[] = ['assignment', 'title', 'finish'];
  calendarListEntries: Appointment[] = [];
  appointments: Appointment[] = [];
  displayedCalendarColumns: string[] = ['date', 'description', 'pad'];
  listSize: number = 1;
  users: User[] = [];

  formGroup1 = new FormGroup({
    title: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z0-9 äöüÄÖÜß-]*'),
    ]),
    entryCheckBox: new FormControl(false, [Validators.required]),
  });

  formGroup2 = new FormGroup({
    description: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z0-9 äöüÄÖÜß-]*'),
    ]),
    date: new FormControl('', [Validators.required]),
    appointmentCheckBox: new FormControl(false, [Validators.required]),
  });

  /**
   *
   * @param appComponent Instance of the AppComponent to get access to global functions.
   * @param http Http client used to send requests to the backend.
   */
  constructor(private appComponent: AppComponent, private http: HttpClient) {}

  /**
   * Entry point of the component. Ensures that the user is logged in and member of a fire brigade.
   * Initializes the lists and the orientation listener.
   * @returns If the user is not logged in, the app component will route to the home component (login page). If the user is logged in but not member of a fire brigade, it will route to the "Search Fire Brigade" page.
   */
  ngOnInit() {
    if (!this.appComponent.authorize()) {
      return;
    }
    if (!this.appComponent.checkFireBrigadeMembership()) {
      return;
    }

    // add dummy items to be able to get the list item height in computeListSize()
    this.blackBoardListEntries = [new BlackBoardEntry()];
    this.calendarListEntries = [new Appointment()];

    screen.orientation.addEventListener('change', (event) => {
      setTimeout(() => {
        this.setColumns();
        this.fillEntryList(this.entries);
        this.fillAppointmentList(this.appointments);
      });
    });

    this.setColumns();
    this.getEntries();
    this.getAppointments();
    this.formGroup2.controls.date.setValue(this.appComponent.getCurrentDateAndTime());

    // The members need to be loaded for the functionality, that a fire brigade leader
    // can assign black board entries to members. If this component is loaded via url
    // and not by clicking on the button in the side navigation bar, then the app
    // component will first get the user position from the backend, in which case
    // this component needs to wait for it. Therefore a timeout is used here.
    setTimeout(() => {
      if (this.isLeader()) {
        this.getMembers();
      }
    }, 2000);
  }

  /**
   * Sets the calendar list columns, so that the padding column is removed for small screen widths.
   */
  setColumns() {
    if (window.innerWidth <= 600) {
      this.displayedCalendarColumns = ['date', 'description'];
    } else {
      this.displayedCalendarColumns = ['date', 'description', 'pad'];
    }
  }

  /**
   * Gets the members of the current fire brigade from the backend.
   */
  getMembers() {
    this.http
      .get<User[]>(environment.baseurl + 'fire-brigade/' + this.appComponent.getFireBrigadeId() + '/members')
      .subscribe({
        next: (answer) => {
          this.users = answer;
        },
        error: (error) => {
          console.log('Error in get users', `${JSON.stringify(error, null, 3)}`);
        },
      });
  }

  /**
   * Gets the black board entries of the current fire brigade from the backend.
   */
  getEntries() {
    this.http
      .get<BlackBoardEntry[]>(environment.baseurl + 'black-board/' + this.appComponent.getFireBrigadeId())
      .subscribe({
        next: (answer) => this.fillEntryList(answer),
        error: (error) => console.log('Error in get entries', `${JSON.stringify(error, null, 3)}`),
      });
  }

  /**
   * Gets the calendar appointments of the current fire brigade from the backend.
   */
  getAppointments() {
    this.http.get<Appointment[]>(environment.baseurl + 'calendar/' + this.appComponent.getFireBrigadeId()).subscribe({
      next: (answer) => this.fillAppointmentList(answer),
      error: (error) => console.log('Error in get appointments', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * Fills the black board entry list with all the given black board entries. If there
   * are less items than would fit in the given space, the remaining space will be filled
   * with empty items. Furthmore, if an entry is assigned to a user who has a profile picture,
   * the profile picture will be loaded.
   * @param answer List of black board entries to fill the entry list with.
   */
  fillEntryList(answer: BlackBoardEntry[]) {
    this.entries = answer;
    const list: BlackBoardEntry[] = [];
    for (let entry of answer) {
      list.push(entry);
    }
    this.computeListSize();
    const size: number = list.length;
    if (size < this.listSize) {
      for (let i = 0; i < this.listSize - size; i++) {
        list.push(new BlackBoardEntry());
      }
    }
    this.blackBoardListEntries = list;

    // A timeout is necessary here, as the entries first have to be displayed
    // in the list so that the profile picture images are loaded already and
    // can be set to a custom one if given.
    setTimeout(() => {
      // set profile pictures
      for (let entry of answer) {
        if (entry.assignedTo) {
          this.setProfilePicture(entry.assignedTo, entry.entryId);
        }
      }
    }, 500);
  }

  /**
   * Fills the calendar appointment list with all the given appointments. If there
   * are less items than would fit in the given space, the remaining space will be filled
   * with empty items.
   * @param answer List of calendar appointments to fill the appointment list with.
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
   * Computes the amount of items (listSize) that can fit inside the given space
   * for the various lists.
   */
  computeListSize() {
    const height: number = Math.floor(document.getElementsByClassName('table-wrapper').item(0)?.clientHeight!);
    const headerHeight: number = Math.floor(document.getElementsByClassName('list-header').item(0)?.clientHeight!);
    const itemHeight: number = Math.floor(document.getElementsByClassName('list-item').item(0)?.clientHeight!);
    this.listSize = Math.floor((height - headerHeight) / itemHeight);
  }

  /**
   * Checks whether the given black board entry is assigned to
   * any user or not.
   * @param entry An entry to be checked whether it is assigned.
   * @returns True if the black board entry is assigned, otherwise False.
   */
  isAssigned(entry: BlackBoardEntry): boolean {
    return entry.assignedTo != null;
  }

  /**
   * Checks whether the given black board entry is assigned to
   * the own user or not.
   * @param entry An entry to be checked whether it is assigned to the own user.
   * @returns True if the black board entry is assigned to the own user, otherwise False.
   */
  isAssignedToUser(entry: BlackBoardEntry): boolean {
    if (this.isAssigned(entry)) {
      return entry.assignedTo.userId === this.appComponent.getUserId();
    } else {
      return false;
    }
  }

  /**
   * Checks whether the own user has the leader position (Wehrleiter/in) or not.
   * @returns True if the own user has the leader position (Wehrleiter/in), otherwise False.
   */
  isLeader(): boolean {
    return this.appComponent.getUserPosition() === Constants.LEADER_RANK;
  }

  /**
   * Takes a name string which is separated by a semicolon and replaces the semicolon with a space. Used
   * to transform the name strings obtained from the backend into a normal readible layout.
   * @param nameString A string which contains the first and last name of a user separated by a semicolon.
   * @returns The given string, but the semicolon is replaced with a space.
   * @example
   * getName('Max;Mustermann');
   */
  getName(nameString: string): string {
    return nameString.replace(';', ' ');
  }

  /**
   * Sends a post request to the backend to store a new black board entry in the database.
   * The title is taken from the input field.
   */
  postEntry() {
    const dto: PostBlackBoardEntryDto = {
      title: this.formGroup1.controls.title.value!,
      showInDistrict: this.formGroup1.controls.entryCheckBox.value!,
      creator: this.appComponent.getUserId(),
    };
    this.http.post(environment.baseurl + 'black-board/new/' + this.appComponent.getFireBrigadeId(), dto).subscribe({
      complete: () => {
        this.formGroup1.controls.title.setValue('');
        this.formGroup1.controls.entryCheckBox.setValue(false);
        this.getEntries();
      },
      error: (error) => console.log('Error in post entry', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * Sends a post request to the backend to finish the entry identified by the given id.
   * @param entryId Id of the entry which should be finished.
   */
  postFinishEntry(entryId: string) {
    this.http.post(environment.baseurl + 'black-board/finish/' + entryId, {}).subscribe({
      complete: () => this.getEntries(),
      error: (error) => console.log('Error in post finish entry', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * Sends a post request to the backend to assign the given entry to the user identified
   * by the given user id (assignTo).
   * @param entry Entry to be assigned.
   * @param assignTo User id of the user to whom the entry should be assigned.
   */
  assignToUser(entry: BlackBoardEntry, assignTo: string) {
    const userId: string = assignTo === '' ? this.appComponent.getUserId() : assignTo;
    const dto: AssignEntryDto = {
      entryId: entry.entryId,
      userId: userId,
    };
    this.http.post(environment.baseurl + 'black-board/assign', dto).subscribe({
      complete: () => this.getEntries(),
      error: (error) => console.log('Error in post assign entry', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * Sends a post request to the backend to store a new calendar appointment in the database.
   * The description and the date is taken from the inputs.
   */
  postAppointment() {
    const dto: PostAppointmentDto = {
      date: this.formGroup2.controls.date.value!,
      description: this.formGroup2.controls.description.value!,
      showInDistrict: this.formGroup2.controls.appointmentCheckBox.value!,
    };
    this.http.post(environment.baseurl + 'calendar/' + this.appComponent.getFireBrigadeId(), dto).subscribe({
      complete: () => {
        this.formGroup2.controls.description.setValue('');
        this.formGroup2.controls.appointmentCheckBox.setValue(false);
        this.formGroup2.controls.date.setValue('');
        this.getAppointments();
      },
      error: (error) => console.log('Error in post appointment', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * Transforms a date string as it is stored in the backend to a normal readible layout.
   * @param date Date string in the YYYY-MM-DDTHH:MM format.
   * @returns Date string in the 'DD.MM.YYYY, HH:MM Uhr' format.
   * @example
   * getDateString('2023-12-08T12:00');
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
   * Checks whether the date of an appointment is in the past ('old') or not.
   * Used to display old dates differently in the list.
   * @param appointment Appointment to be checked whether its date is in the past.
   * @returns True if the date of the appointment is in the past, otherwise False.
   */
  isOldDate(appointment: Appointment): boolean {
    return new Date(appointment.date).getTime() < Date.now();
  }

  /**
   * Sets the profile picture of a given user on a black board entry which is
   * assigned to the user.
   * @param user User to whom the entry is assigned, has a profilePicture field.
   * @param entryId Entry which is assigned to the given user.
   */
  setProfilePicture(user: User, entryId: string) {
    if (user.profilePicture !== null) {
      const buffer = Buffer.from(user.profilePicture);
      const blob = new Blob([buffer], {
        type: 'image',
      });
      let url = URL.createObjectURL(blob);
      let img = document.getElementById('picture-' + entryId) as HTMLImageElement;
      img.src = url;
    }
  }

  /**
   * Calls the routeTo function of the app component to route to the given route.
   * @param route Route to which the user will be redirected.
   * @example
   * routeTo('overview');
   */
  routeTo(route: string) {
    this.appComponent.routeTo(route);
  }
}
