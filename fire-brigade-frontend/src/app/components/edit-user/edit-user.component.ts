/**
 * @author Jannis Umbach
 * @description
 * This component is used to edit the user profile. It shows the values of the profile which
 * the user putted in during the registration. The user can edit the values by clicking on the edit button (small pen).
 * After every edit the page will be reloaded to show the new values on the page and in the toolbar.
 */

import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AppComponent } from 'src/app/app.component';
import { Buffer } from 'buffer';
import { MatDialog } from '@angular/material/dialog';
import { EditUserDialogComponent } from './dialogs/edit-user-dialog/edit-user-dialog.component';
import EditUserDto from 'src/dto/editUserDto';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css'],
})
/**
 * @module components/edit-user/EditUserComponent
 */
export class EditUserComponent implements OnInit {
  user: any = {};
  displayedUser: any = {};

  /**
   *
   * @param {HttpClient} httpClient HttpClient to send requests to the backend
   * @param {AppComponent} appComponent instance of the AppComponent to get access to global functions
   * @param {MatDialog} dialog MatDialog, used to show a small input popup where the user can edit a certain profile information
   */
  constructor(private appComponent: AppComponent, private httpClient: HttpClient, public dialog: MatDialog) {}

  /**
   * @description
   * This function will be called at the very beginning of the component. It first checks if the user is logged in.
   * If the user is logged in, the user profile will be loaded from the backend and the values will be processed to be displayed for the user
   * in the frontend. Furthermore the profile picture will be loaded from the backend and displayed in the frontend (if existent).
   */
  ngOnInit() {
    if (!this.appComponent.authorize()) {
      return;
    }
    this.httpClient.get<any>(environment.baseurl + 'users/' + this.appComponent.getCookie('userId')).subscribe({
      next: (result) => {
        if (result != null) {
          this.user = result.user;
          this.separateStrings(result.user);
        }
        if (result.user.profilePicture != null) {
          const buffer = Buffer.from(result.user.profilePicture);
          const blob = new Blob([buffer], {
            type: 'image/jpeg',
          });
          let url = URL.createObjectURL(blob);
          let img = document.getElementById('profile-picture') as HTMLImageElement;
          img.src = url;
        }
        if (result.user.profilePicture == null) {
          let img = document.getElementById('profile-picture') as HTMLImageElement;
          img.src = '../assets/img/profile-picture-placeholder.png';
        }
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

  /**
   *
   * @param {JSON} result result of the get request from the backend (contains a user object)
   * @description
   * This function is used to separate the address and the name of the user from the result of the get request.
   * @example
   * result.name = 'Max;Mustermann'
   * this.displayedUser.name = 'Max Mustermann'
   */
  separateStrings(result: any) {
    this.displayedUser = {
      name: result.name.split(';')[0] + ' ' + result.name.split(';')[1],
      streetAndNumber: result.address.split(';')[0] + ' ' + result.address.split(';')[1],
      postalCodeAndCity: result.address.split(';')[2] + ' ' + result.address.split(';')[3],
      username: result.username,
      password: result.password,
      position: result.position,
      phone: result.telephoneNumber,
    };
  }

  /**
   * @description
   * This function is used to edit the position of the user. It opens a small popup where the user can edit the position.
   * After the user clicked on the save button, the new position will be sent to the backend and the page will be reloaded.
   */
  editPosition() {
    const dialogRef = this.dialog.open(EditUserDialogComponent, {
      width: '350px',
      data: { editMode: 'position', position: this.user.position },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null && result != '') {
        let dto: EditUserDto = new EditUserDto();
        dto.editMode = 'position';
        dto.payload = { position: result.position };

        this.httpClient
          .post<any>(environment.baseurl + 'users/editUser/' + this.appComponent.getCookie('userId'), dto)
          .subscribe({
            next: (result) => {
              this.reloadWindow();
            },
            error: (error) => {
              console.error(error);
            },
          });
      }
    });
  }

  /**
   * @description
   * This function is used to edit the name of the user. It opens a small popup where the user can edit the name.
   * After the user clicked on the save button, the new name will be sent to the backend and the page will be reloaded.
   */
  editName() {
    const dialogRef = this.dialog.open(EditUserDialogComponent, {
      width: '350px',
      data: { editMode: 'name', firstname: this.user.name.split(';')[0], lastname: this.user.name.split(';')[1] },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null && result != '') {
        let dto: EditUserDto = new EditUserDto();
        dto.editMode = 'name';
        dto.payload = { name: result.firstName + ';' + result.lastName };

        this.httpClient
          .post<any>(environment.baseurl + 'users/editUser/' + this.appComponent.getCookie('userId'), dto)
          .subscribe({
            next: (result) => {
              this.reloadWindow();
            },
            error: (error) => {
              console.error(error);
            },
          });
      }
    });
  }

  /**
   * @description
   * This function is used to edit the profile picture of the user. It opens a small popup where the user can edit the profile picture.
   * After the user clicked on the save button, the new profile picture or null (user deleted its profile picture)
   * will be sent to the backend and the page will be reloaded.
   */
  editProfilePicture() {
    const dialogRef = this.dialog.open(EditUserDialogComponent, {
      width: '350px',
      data: { editMode: 'profilePicture' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null && result != '') {
        let dto: EditUserDto = new EditUserDto();
        dto.editMode = 'profilePicture';
        dto.payload = { profilePicture: result.profilePicture };
        const fd = new FormData();
        fd.append('editMode', dto.editMode);
        if (result.profilePicture != null) {
          fd.append('profilePicture', result.profilePicture, result.profilePicture.name);
        } else {
          fd.append('profilePicture', '');
        }

        if (
          result.profilePicture != null &&
          (result.profilePicture.type === 'image/jpeg' || result.profilePicture.type === 'image/png')
        ) {
          this.httpClient
            .post<any>(environment.baseurl + 'users/editUser/' + this.appComponent.getCookie('userId'), fd)
            .subscribe({
              complete: () => {
                this.reloadWindow();
              },
              error: (error) => {
                console.error(error);
              },
            });
        } else if (result.profilePicture == null) {
          this.httpClient
            .post<any>(environment.baseurl + 'users/editUser/' + this.appComponent.getCookie('userId'), fd)
            .subscribe({
              complete: () => {
                this.reloadWindow();
              },
              error: (error) => {
                console.error(error);
              },
            });
        }
      }
    });
  }

  /**
   * @description
   * This function is used to edit the address of the user. It opens a small popup where the user can edit the address.
   * After the user clicked on the save button, the new address will be sent to the backend and the page will be reloaded.
   */
  editAddress() {
    const dialogRef = this.dialog.open(EditUserDialogComponent, {
      width: '550px',
      data: {
        editMode: 'address',
        street: this.user.address.split(';')[0],
        houseNumber: this.user.address.split(';')[1],
        postalCode: this.user.address.split(';')[2],
        city: this.user.address.split(';')[3],
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null && result != '') {
        let dto: EditUserDto = new EditUserDto();
        dto.editMode = 'address';
        dto.payload = {
          address: result.street + ';' + result.houseNumber + ';' + result.postalCode + ';' + result.city,
        };
        this.httpClient
          .post<any>(environment.baseurl + 'users/editUser/' + this.appComponent.getCookie('userId'), dto)
          .subscribe({
            next: (result) => {
              this.reloadWindow();
            },
            error: (error) => {
              console.error(error);
            },
          });
      }
    });
  }

  /**
   * @description
   * This function is used to edit the phone number of the user. It opens a small popup where the user can edit the phone number.
   * After the user clicked on the save button, the new phone number will be sent to the backend and the page will be reloaded.
   */
  editPhone() {
    const dialgoRef = this.dialog.open(EditUserDialogComponent, {
      width: '350px',
      data: { editMode: 'phone', phone: this.user.telephoneNumber },
    });

    dialgoRef.afterClosed().subscribe((result) => {
      if (result != null && result != '') {
        let dto: EditUserDto = new EditUserDto();
        dto.editMode = 'phone';
        dto.payload = { phone: result.phone };

        this.httpClient
          .post<any>(environment.baseurl + 'users/editUser/' + this.appComponent.getCookie('userId'), dto)
          .subscribe({
            next: (result) => {
              this.reloadWindow();
            },
            error: (error) => {
              console.error(error);
            },
          });
      }
    });
  }

  /**
   * @description
   * This function is used to edit the password of the user. It opens a small popup where the user can edit the password.
   * After the user clicked on the save button, the new password will be sent to the backend and the page will be reloaded.
   */
  editPassword() {
    const dialgoRef = this.dialog.open(EditUserDialogComponent, {
      width: '350px',
      data: { editMode: 'password', password: this.user.password },
    });

    dialgoRef.afterClosed().subscribe((result) => {
      if (result != null && result != '') {
        let dto: EditUserDto = new EditUserDto();
        dto.editMode = 'password';
        dto.payload = { password: result.password, username: this.user.username };
        this.httpClient
          .post<any>(environment.baseurl + 'users/editUser/' + this.appComponent.getCookie('userId'), dto)
          .subscribe({
            next: (result) => {
              this.reloadWindow();
            },
            error: (error) => {
              console.error(error);
            },
          });
      }
    });
  }

  /**
   * @description
   * This function is used to edit the username of the user. It opens a small popup where the user can edit the username.
   * After the user clicked on the save button, the new username will be sent to the backend and the page will be reloaded.
   */
  editUsername() {
    const dialogRef = this.dialog.open(EditUserDialogComponent, {
      width: '350px',
      data: { editMode: 'username', username: this.user.username },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null && result != '' && this.user.username != result.username) {
        let dto: EditUserDto = new EditUserDto();
        dto.editMode = 'username';
        dto.payload = { username: result.username };

        this.httpClient
          .post<any>(environment.baseurl + 'users/editUser/' + this.appComponent.getCookie('userId'), dto)
          .subscribe({
            next: (result) => {
              if (result == null) {
                alert('Username already exists!');
              }
              this.reloadWindow();
            },
            error: (error) => {
              console.error(error);
            },
          });
      }
    });
  }

  /**
   * @param {any} course course which should be removed
   * @description
   * This function is called when the user clicks on the delete icon of a certified course. After sending the request with
   * the Id of the course to the backend (deletes the course), the page will be reloaded.
   */
  removeCourse(course: any) {
    let dto: EditUserDto = new EditUserDto();
    dto.editMode = 'certifiedCourses';
    dto.payload = { certifiedCourseId: course.courseId };
    this.httpClient
      .post<any>(environment.baseurl + 'users/editUser/' + this.appComponent.getCookie('userId'), dto)
      .subscribe({
        next: (result) => {
          this.reloadWindow();
        },
        error: (error) => {
          console.error(error);
        },
      });
  }

  /**
   * @description
   * This function is used to edit the certified courses of the user. It opens a small popup where the user can input the name,
   * the date of acquisition and the file of the certified course.
   * After the user clicked on the save button, the new certified course will be sent to the backend and the page will be reloaded.
   */
  addCourse() {
    const dialogRef = this.dialog.open(EditUserDialogComponent, {
      width: '550px',
      data: { editMode: 'certifiedCourses', courses: this.user.certifiedCourses },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null && result != '') {
        let fdCertifiedCourse = new FormData();
        fdCertifiedCourse.append('name', result.name);
        fdCertifiedCourse.append('acquiredAt', result.acquiredAt);
        fdCertifiedCourse.append('file', result.file, result.file.name);

        this.httpClient
          .post<any>(
            environment.baseurl + 'users/' + 'addCertifiedCourse/' + this.appComponent.getCookie('userId'),
            fdCertifiedCourse
          )
          .subscribe({
            next: (result) => {
              if (result != null) {
                this.reloadWindow();
              } else {
                console.log('certified course not added');
              }
            },
            error: (error) => console.log('Error on post certified course', `${JSON.stringify(error, null, 3)}`),
          });
      }
    });
  }

  /**
   * @param {any} course course related to the download which was clicked
   * @description
   * This function is called when the user clicks on the download icon of a certified course. It extracts the file url
   * out of the file and opens a new tab with the file.
   */
  showPDF(course: any) {
    let buffer = Buffer.from(course.file);
    let file = new Blob([buffer], { type: 'application/pdf' });
    var fileURL = URL.createObjectURL(file);
    window.open(fileURL);
  }

  reloadWindow() {
    window.location.reload();
  }
}
