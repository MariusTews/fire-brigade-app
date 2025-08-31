import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AppComponent } from 'src/app/app.component';
import { Timeline } from 'vis-timeline';
import { DataSet } from 'vis-data';
import { ThemePalette } from '@angular/material/core';
import WorkTimeDto from 'src/dto/workTimeDto';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { MatSnackBar } from '@angular/material/snack-bar';

/**
 * @author Jannis Umbach
 * @description
 * This component displays a work time planner. It consists of a timeline, where the user can see the work times of all members of the fire brigade.
 * The timeline is an external vis.js timeline (documentation: https://visjs.github.io/vis-timeline/docs/timeline/). With some inputs for the worktime
 * start/end, holiday start/end and the color of the bar, the user can create a new work time for himself.
 */

@Component({
  selector: 'app-work-time',
  templateUrl: './work-time.component.html',
  styleUrls: ['./work-time.component.scss'],
})
/**
 * @module components/work-time/WorkTimeComponent
 */
export class WorkTimeComponent implements OnInit {
  // timeline settings
  timeline!: Timeline;
  options!: {};
  timelineData: any;
  groups: any;
  @ViewChild('timeline', { static: true })
  timelineContainer!: ElementRef;
  userWorkTimeIds: any = [];

  // form inputs
  submitButtonDisabled = true;
  currentStartWorktime: any = null;
  currentEndWorktime: any = null;
  currentBarColor: any = '#f99b7d';
  color: ThemePalette = 'accent';
  holidayMode = false;

  /**
   *
   * @param appComponent instance of the AppComponent to get access to global functions
   * @param httpClient HttpClient to send requests to the backend
   * @param _snackBar MatSnackBar to display error messages
   */
  constructor(private appComponent: AppComponent, private httpClient: HttpClient, private _snackBar: MatSnackBar) {
    // this.getTimelineData();
    // this.getTimelineGroups();
    this.getOptions();
  }

  /**
   *
   * @returns if the user is not logged in ==> app component will route to home / if the user is not in a fire brigade ==> app component will route to searchFireBrigade
   * @description
   * Will be called after the component is initialized. It initializes the timeline and loads the work times from the backend.
   * After a small timeout, the timeline will be redrawn to ensure that the timeline is displayed correctly (no timeout will lead to
   * a wrong display of the timeline in some cases)
   */
  ngOnInit() {
    if (!this.appComponent.authorize()) {
      return;
    }
    if (!this.appComponent.checkFireBrigadeMembership()) {
      return;
    }
    this.timeline = new Timeline(this.timelineContainer.nativeElement, this.timelineData, this.options);
    this.getOptions();

    this.loadWorkTimes();

    setTimeout(() => {
      this.timeline.redraw();
    }, 500);
  }

  /**
   * @description
   * Loads the work times from the backend, creates a group for each user and adds the work times to the timeline.
   */
  async loadWorkTimes() {
    //create group for each user
    this.groups = new DataSet();
    await this.httpClient
      .get(environment.baseurl + 'fire-brigade/' + this.appComponent.getFireBrigadeId() + '/members')
      .subscribe({
        next: (members: any) => {
          members.forEach((member: any) => {
            this.groups.add({
              id: member.userId,
              content: member.name.split(';')[0] + ' ' + member.name.split(';')[1],
            });
          });
        },
        error: (error) => console.log('Error in get firebrigade', `${JSON.stringify(error, null, 3)}`),
      });
    this.httpClient.get(environment.baseurl + 'workTime/' + this.appComponent.getFireBrigadeId()).subscribe({
      next: (workTimes: any) => {
        // add work times to timeline
        this.timelineData = new DataSet();
        workTimes.forEach((workTime: any) => {
          if (workTime.owner.userId === this.appComponent.getUserId()) {
            this.userWorkTimeIds.push(workTime.workTimeId);
          }
          this.timelineData.add({
            id: workTime.workTimeId,
            group: workTime.owner.userId,
            start: workTime.workTimeStart,
            end: workTime.workTimeEnd,
            content: workTime.holidayMode
              ? 'Urlaub ' + workTime.owner.name.split(';')[0] + ' ' + workTime.owner.name.split(';')[1]
              : 'Arbeitszeit ' + workTime.owner.name.split(';')[0] + ' ' + workTime.owner.name.split(';')[1],
            title: workTime.holidayMode
              ? 'Urlaub ' +
                workTime.owner.name.split(';')[0] +
                ' ' +
                workTime.owner.name.split(';')[1] +
                ' ' +
                new Date(workTime.workTimeStart).toLocaleDateString() +
                ' - ' +
                new Date(workTime.workTimeEnd).toLocaleDateString()
              : 'Arbeitszeit ' +
                workTime.owner.name.split(';')[0] +
                ' ' +
                workTime.owner.name.split(';')[1] +
                ' ' +
                new Date(workTime.workTimeStart).toLocaleDateString() +
                ' ' +
                new Date(workTime.workTimeStart).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) +
                ' - ' +
                new Date(workTime.workTimeEnd).toLocaleDateString() +
                ' ' +
                new Date(workTime.workTimeEnd).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            style: 'background-color: ' + workTime.workTimeColor + '; border: 0; border-radius: 10px',
          });
        });

        // set groups, options and items to timeline
        this.timeline.setGroups(this.groups);
        this.timeline.setOptions(this.options);
        this.timeline.setItems(this.timelineData);
        this.timeline.redraw();
      },
      error: (error) => console.log('Error in get worktimes', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * @description
   * Sets the options for the timeline. The options are defined in the vis.js documentation (https://visjs.github.io/vis-timeline/docs/timeline/).
   * Implements the onRemove function, which will be called if the user clicks on the delete button of a work time.
   */
  getOptions() {
    this.options = {
      stack: false,
      width: '100%',
      height: '100%',
      start: new Date(),
      end: new Date(1000 * 60 * 60 * 24 + new Date().valueOf()),
      editable: {
        remove: true,
      },
      showCurrentTime: true,
      margin: {
        item: 10, // minimal margin between items
        axis: 5, // minimal margin between items and the axis
      },
      // autoResize: true,
      orientation: 'top',
      onRemove: (item: any) => {
        this.removeWorkTime(item.id);
      },
    };
  }

  /**
   *
   * @param wirTimeId id of the work time which should be deleted
   * @description
   * Sends a delete request to the backend to delete the work time with the given id if the worktime belongs to the user. After a successful delete, the page will be reloaded.
   */
  removeWorkTime(workTimeId: string) {
    if (this.userWorkTimeIds.includes(workTimeId)) {
      this.httpClient.delete<any>(environment.baseurl + `workTime/deleteWorkTime/${workTimeId}`).subscribe({
        complete: () => {
          window.location.reload();
        },
        error: (error) => console.log('Error in delete worktime', `${JSON.stringify(error, null, 3)}`),
      });
    } else {
      this.openSnackBar('Du kannst nur deine eigenen Arbeitszeiten/Urlaubszeiten löschen!', 'OK');
    }
  }

  /**
   * @description
   * Will be called if the user clicks on the submit button. It will create a new work time for the user.
   * After succesful safe in the backend the page reloads to display the new work time.
   */
  createWorkTime() {
    const workTimeDto: WorkTimeDto = {
      userId: this.appComponent.getUserId(),
      fireBrigadeId: this.appComponent.getFireBrigadeId(),
      workTimeStart: this.currentStartWorktime,
      workTimeEnd: this.currentEndWorktime,
      workTimeColor: this.currentBarColor,
      holidayMode: this.holidayMode,
    };

    this.httpClient.post<any>(environment.baseurl + 'workTime/createWorkTime', workTimeDto).subscribe({
      complete: () => {
        window.location.reload();
      },
      error: (error) => console.log('Error in post worktime', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   *
   * @param {boolean} checked event paramenter of the holiday mode toggle
   */
  onChangeHolidayMode(checked: boolean) {
    this.holidayMode = checked;
    this.currentStartWorktime = null;
    this.currentEndWorktime = null;
  }

  onChangeStartWorktime(event: any) {
    this.currentStartWorktime = event.target.value;
  }

  onChangeEndWorktime(event: any) {
    this.currentEndWorktime = event.target.value;
  }

  onChangeBarColor(event: any) {
    this.currentBarColor = event.target.value;
  }

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action, {
      duration: 5000,
    });
  }
}

// DEMO TEMPLATE OF THE TIMELINE FROM THE VIS.JS DOCUMENTATION
// getTimelineGroups() {
//   // create groups
//   this.groups = new DataSet([
//     { id: 1, content: 'Mitglied&nbsp;1' },
//     { id: 2, content: 'Mitglied&nbsp;2' },
//     { id: 3, content: 'Mitglied&nbsp;3' },
//     { id: 4, content: 'Mitglied&nbsp;4' },
//     { id: 5, content: 'Mitglied&nbsp;5' },
//   ]);
// }

// getTimelineData() {
//   // Create a DataSet (allows two way data-binding)
//   // create items
//   this.data = new DataSet();
//   var count = 100;
//   var order = 1;
//   var truck = 1;
//   var max: any = 0.02;

//   let end1 = new Date();
//   end1.setDate(end1.getDate() + 3);
//   end1.setHours(23, 59, 59, 999);
//   this.data.add({
//     id: 1234,
//     group: 5,
//     start: new Date().setHours(0, 0, 0, 0),
//     end: end1,
//     content: 'Demo Urlaub Jannis',
//     title: 'Demo Urlaub Jannis',
//     style: 'background-color: var(--secondary-color); border: 0; border-radius: 10px',
//   });

//   // create 4 truck groups, then order inside each group
//   for (var j = 0; j < 4; j++) {
//     var date = new Date();
//     for (var i = 0; i < count / 4; i++) {
//       date.setHours(date.getHours() + 4 * Math.random());
//       var start = new Date(date);

//       date.setHours(date.getHours() + 2 + Math.floor(Math.random() * 4));
//       var end = new Date(date);

//       this.data.add({
//         id: order,
//         group: truck,
//         start: start,
//         end: end,
//         content: 'Schicht ' + order,
//         title: 'Schicht ' + order,
//         style: 'background-color: var(--primary-color); border: 0; border-radius: 10px',
//       });

//       order++;
//     }
//     truck++;
//   }
// }
