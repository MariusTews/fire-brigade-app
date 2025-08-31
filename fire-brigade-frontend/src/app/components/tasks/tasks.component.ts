import { AppComponent } from 'src/app/app.component';
import { Component, OnInit } from '@angular/core';
import BlackBoardEntry from 'src/model/blackBoardEntry';
import User from 'src/model/user';
import Constants from 'src/util/constants';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import Appointment from 'src/model/appointment';
import { FormControl, FormGroup, Validators } from '@angular/forms';

/**
 * @author Jannis Umbach (logic mainly taken out of BlackBoardAndCalendarComponent (Marius Tews))
 * @description
 * Displays the tasks of the user in the overview page.
 */

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss'],
})
/**
 * @module components/tasks/TasksComponent
 */
export class TasksComponent implements OnInit {
  /**
   *
   * @param appComponent instance of the AppComponent to get access to global functions
   * @param httpClient HttpClient to send requests to the backend
   */
  constructor(private appComponent: AppComponent, private httpClient: HttpClient) {}

  blackBoardListEntries: BlackBoardEntry[] = [];
  entries: BlackBoardEntry[] = [];
  displayedBlackBoardColumns: string[] = ['assignment', 'title', 'finish'];
  listSize: number = 1;
  users: User[] = [];

  calendarListEntries: Appointment[] = [];

  formGroup2 = new FormGroup({
    description: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z0-9 äöüÄÖÜß-]*'),
    ]),
    date: new FormControl('', [Validators.required]),
  });

  /**
   * @description
   * This function will be called when the component is initialized.
   * It set a screen orientation listener to update the list size if the screen orientation changes.
   * This ensures that the list always contains the right amount of empty items. It also loads
   * all black board entries and loads all users if the user is a leader.
   */
  ngOnInit(): void {
    this.blackBoardListEntries.push(new BlackBoardEntry());
    screen.orientation.addEventListener('change', (event) => {
      setTimeout(() => {
        this.fillEntryList(this.entries);
      });
    });

    this.getEntries();

    setTimeout(() => {
      if (this.isLeader()) {
        this.getUsers();
      }
    }, 500);
  }

  /**
   * @description
   * This function makes an http get request to the backend and loads all users which are
   * in the same fire brigade as the user.
   */
  getUsers() {
    this.httpClient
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
   *
   * @param {BlackBoardEntry} entry entry to check if assigned to a user or not
   * @returns true if the entry is assigned to a user, false otherwise
   */
  isAssigned(entry: BlackBoardEntry): boolean {
    return entry.assignedTo != null;
  }

  /**
   *
   * @param {BlackBoardEntry} entry entry to check if assigned to the current user or not
   * @returns true if the entry is assigned to the current user, false otherwise
   */
  isAssignedToUser(entry: BlackBoardEntry): boolean {
    if (this.isAssigned(entry)) {
      return entry.assignedTo.userId === this.appComponent.getUserId();
    } else {
      return false;
    }
  }

  /**
   *
   * @returns true if the current user is a leader, false otherwise
   */
  isLeader(): boolean {
    return this.appComponent.getUserPosition() === Constants.LEADER_RANK;
  }

  /**
   *
   * @param nameString name to replace the ';' with a space
   * @returns the name of the user without the ';'
   * @example 'Max;Mustermann' -> 'Max Mustermann'
   */
  getName(nameString: string): string {
    return nameString.replace(';', ' ');
  }

  /**
   * @description
   * This function makes a http get request to the backend and loads all black board entries of the
   * current fire brigade. The result will be passed to the fillEntryList function.
   */
  getEntries() {
    this.httpClient
      .get<BlackBoardEntry[]>(environment.baseurl + 'black-board/' + this.appComponent.getFireBrigadeId())
      .subscribe({
        next: (answer) => this.fillEntryList(answer),
        error: (error) => console.log('Error in get entries', `${JSON.stringify(error, null, 3)}`),
      });
  }

  /**
   *
   * @param {BlackBoardEntry} answer list of black board entries to fill the list with (result of getEntries())
   * @description
   * This function fills the list blackBoardListEntries with the elementes of the answer. It also computes the list size to ensure
   * that there are enough empty items in the list to alawys fill the screen. After the filling logic, the blackBoardListEntries contains
   * all black board entries of the current fire brigade, which are assigned to the current user.
   */
  fillEntryList(answer: BlackBoardEntry[]) {
    this.entries = answer;

    const list: BlackBoardEntry[] = [];
    for (let entry of answer) {
      entry.assignedTo?.userId === this.appComponent.getUserId() && list.push(entry);
    }
    this.computeListSize();
    const size: number = list.length;
    if (size < this.listSize) {
      for (let i = 0; i < this.listSize - size; i++) {
        list.push(new BlackBoardEntry());
      }
    }
    this.blackBoardListEntries = list;
  }

  /**
   * @description
   * This function computes the right list size for the black board entries list, to ensure that the list always fills the screen.
   * Datails //TODO @Marius
   */
  computeListSize() {
    const height: number = Math.floor(document.getElementsByClassName('table-wrapper-task').item(0)?.clientHeight!);
    const headerHeight: number = Math.floor(document.getElementsByClassName('list-header-task').item(0)?.clientHeight!);
    let itemHeight: number = Math.floor(document.getElementsByClassName('list-item-task').item(0)?.clientHeight!);
    // itemHeight = 52;
    this.listSize = Math.floor((height - headerHeight) / itemHeight);
  }

  /**
   *
   * @param entryId id of the entry which the current user completed
   * @description
   * This function will be called when the user clicks on the finish button of an entry. It makes a http post request to the backend
   * to set the entry as finished. After the request is complete, the getEntries function will be called to update the list.
   */
  postFinishEntry(entryId: string) {
    this.httpClient.post(environment.baseurl + 'black-board/finish/' + entryId, {}).subscribe({
      complete: () => this.getEntries(),
      error: (error) => console.log('Error in post finish entry', `${JSON.stringify(error, null, 3)}`),
    });
  }
}
