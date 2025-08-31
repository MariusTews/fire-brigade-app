import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { AppComponent } from 'src/app/app.component';
import { environment } from 'src/environments/environment';
import FireBrigade from 'src/model/fireBrigade';
import Constants from 'src/util/constants';
import JoinFireBrigadeDto from 'src/dto/joinFireBrigadeDto';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { EditUserDialogComponent } from '../edit-user/dialogs/edit-user-dialog/edit-user-dialog.component';

/**
 * @author Jannis Umbach
 * @description
 * This component is used to create a new user account. The user has to put in his personal information
 * like name, username, password, address etc. and has to accept the terms of rights. With an upload button
 * the user also can upload a profile picture for his account. After clicking on 'register' the user will be
 * redirected to the home page if the user does not exist already. Otherwise the user is informed and no account
 * will be created.
 */

@Component({
  selector: 'app-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.css'],
})
/**
 * @module components/create-user/CreateUserComponent
 */
export class CreateUserComponent implements OnInit {
  formGroup = new FormGroup({
    firstName: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z äöüÄÖÜß-]*'),
    ]),
    lastName: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z äöüÄÖÜß-]*'),
    ]),
    userName: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z0-9_-]*'),
    ]),
    userPassword: new FormControl('', [Validators.required, Validators.maxLength(32)]),
    userStreet: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z äöüÄÖÜß-]*'),
    ]),
    userHouseNumber: new FormControl('', [
      Validators.required,
      Validators.maxLength(8),
      Validators.pattern('[0-9]*[a-z]*'),
    ]),
    userPostalCode: new FormControl('', [Validators.required, Validators.maxLength(8), Validators.pattern('[0-9]*')]),
    userCity: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z äöüÄÖÜß-]*'),
    ]),
    userPhone: new FormControl('', [Validators.required, Validators.maxLength(16), Validators.pattern('[0-9]*')]),
    userPosition: new FormControl('', [Validators.required]),
    userAcceptTermsOfRights: new FormControl('', [Validators.required]),
  });
  userRank: string = 'Dienstgrad';

  userPositions: string[] = Constants.USERPOSITIONS;
  userPosition: string = 'Rang';

  fireBrigades: FireBrigade[] = [];
  userFireBrigade: FireBrigade = new FireBrigade();
  displayedUserFireBrigade: string = 'Feuerwehr';

  userCertifiedCourses: any[] = [];
  userCheckedCertifiedCourses: string[] = [];

  profilePicture: File = new File([], '');

  userAlreadyExists: boolean = false;

  /**
   *
   * @param {HttpClient} httpClient HttpClient to send requests to the backend
   * @param {AppComponent} appComponent instance of the AppComponent to get access to global functions
   * @param {MatSnackBar} _snackBar small popup to inform the user about errors
   * @param {MatDialog} dialog popup window, which is used to add certified courses of the user
   */
  constructor(
    private httpClient: HttpClient,
    private appComponent: AppComponent,
    private _snackBar: MatSnackBar,
    public dialog: MatDialog
  ) {}

  /**
   *
   * @returns if the user is logged in ==> app component will route to overview
   * @description
   * Will be called if the component is initialized. If the user is not already logged in,
   * all fire brigades will be loaded from the backend with call of getAllFireBrigades().
   */
  ngOnInit() {
    if (!this.appComponent.checkUserLoggedIn()) {
      return;
    }
    this.getAllFireBrigades();
  }

  /**
   * @description
   * This function loads all fire brigades from the backend and saves them in the fireBrigades array.
   */
  getAllFireBrigades() {
    this.httpClient.get<any>(environment.baseurl + 'fire-brigade/all').subscribe({
      next: (answer) => {
        this.fireBrigades = answer;
      },
      error: (error) => {
        console.log('Error on get all fire brigades', `${JSON.stringify(error, null, 3)}`);
      },
    });
  }

  /**
   * @description
   * Will be called if the user clicks on the register button.
   * After creating the formData with the user information, the user will be created with a post request.
   * If the user already exists (response of the backend will be null), the user will be informed about that.
   * Otherwise the user will be created and for every added course a post request will be sent to the backend.
   * If the user selected a fire brigade, sendFireBrigadeJoinRequest() will be send a post request to the backend.
   */
  async registerUser() {
    this.userAlreadyExists = false;

    // &USELESS??  if (this.formGroup.controls.firstName.value != null && this.formGroup.controls.lastName.value != null) {
    const fd: FormData = this.createNewUserFormData();
    this.httpClient.post<any>(environment.baseurl + 'users/createUser', fd).subscribe({
      next: (answer) => {
        if (answer != null) {
          for (let certifiedCourse of this.userCertifiedCourses) {
            let fdCertifiedCourse = new FormData();
            fdCertifiedCourse.append('name', certifiedCourse.name);
            fdCertifiedCourse.append('acquiredAt', certifiedCourse.acquiredAt);
            fdCertifiedCourse.append('file', certifiedCourse.file, certifiedCourse.file.name);
            this.httpClient
              .post<any>(environment.baseurl + 'users/' + 'addCertifiedCourse/' + answer.userId, fdCertifiedCourse)
              .subscribe({
                next: (result) => {
                  if (result != null) {
                    console.log('certified course added');
                  } else {
                    console.log('certified course not added');
                  }
                },
                error: (error) => console.log('Error on post certified course', `${JSON.stringify(error, null, 3)}`),
              });
          }
          if (this.displayedUserFireBrigade != 'Feuerwehr') {
            this.sendFireBrigadeJoinRequest(answer.userId, this.userFireBrigade.fireBrigadeId);
          } else {
            this.routeTo('home');
          }
        } else {
          console.log('user already exists!');
          this.openSnackBar('Benutzername existiert bereits', 'OK');
        }
      },
      error: (error) => console.log('Error on post fire brigade', `${JSON.stringify(error, null, 3)}`),
    });
    // }
  }

  /**
   * @description
   * Creates a nes FormData object and put in all the user information which the user put in the input fields.
   * @returns FormData with all user information which is nessessary to create a new user
   */
  createNewUserFormData(): FormData {
    let fd = new FormData();
    fd.append('username', this.formGroup.controls.userName.value || '');
    fd.append('userPassword', this.formGroup.controls.userPassword.value || '');
    fd.append('name', this.formGroup.controls.firstName.value + ';' + this.formGroup.controls.lastName.value || '');
    fd.append(
      'address',
      this.formGroup.controls.userStreet.value +
        ';' +
        this.formGroup.controls.userHouseNumber.value +
        ';' +
        this.formGroup.controls.userPostalCode.value +
        ';' +
        this.formGroup.controls.userCity.value || ''
    );
    fd.append('telephoneNumber', this.formGroup.controls.userPhone.value || '');
    fd.append('rank', this.userRank != 'Dienstgrad' ? this.userRank : '');
    fd.append('position', this.formGroup.controls.userPosition.value || '');
    fd.append('profilePicture', this.profilePicture, this.profilePicture.name);
    return fd;
  }

  /**
   *
   * @param {string} userId Id of the user who wants to join the fire brigade
   * @param {string} fireBrigadeId  Id of the fire brigade which the user wants to join
   * @description
   * Sends a post request to the backend to join a fire brigade. After that the user will be redirected to the home page.
   */
  sendFireBrigadeJoinRequest(userId: string, fireBrigadeId: string) {
    const dto: JoinFireBrigadeDto = { userId: userId, fireBrigadeId: fireBrigadeId };
    this.httpClient.post<any>(environment.baseurl + 'fire-brigade/join', dto).subscribe({
      complete: () => {
        this.routeTo('home');
      },
      error: (error) => console.log('Error on post fire brigade', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * @param {string} route route to which the user will be redirected
   * @description
   * Routes the user to the given route.
   * @example
   * routeTo('home');
   */
  public routeTo(route: string) {
    this.appComponent.routeTo(route);
  }

  /**
   *
   * @description
   * The following short functions are used to proceed and save the user input in the input fields.
   */

  selectRank(userRank: string) {
    this.userRank = userRank;
  }

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action, {
      duration: 5000,
    });
  }

  selectPosition(userPosition: string) {
    this.userPosition = userPosition;
    this.formGroup.controls.userPosition.setValue(userPosition);
  }

  selectFireBrigade(userFireBrigade: FireBrigade) {
    this.userFireBrigade = userFireBrigade;
    this.displayedUserFireBrigade = userFireBrigade.name;
  }

  checkBoxTermsOfRightsChange(checked: boolean) {
    if (checked) {
      this.formGroup.controls.userAcceptTermsOfRights.setValue('true');
    } else {
      this.formGroup.controls.userAcceptTermsOfRights.setValue('');
    }
  }

  handleFileInputChange(e: any) {
    if (e.target.files[0].type === 'image/jpeg' || e.target.files[0].type === 'image/png') {
      this.profilePicture = e.target.files[0];
      document.getElementById('file-upload-text')!.innerHTML = 'Profilbild hochgeladen';
    }
  }

  /**
   * @description
   * Constructs a string with all invalid fields of the user input.
   * It is used in to create a matTooltip for the register button.
   * @returns {string} string with all invalid fields
   */
  getInvalidFields(): string {
    let string: string = 'Folgende Werte sind ungültig: ';
    if (this.formGroup.controls.firstName.invalid) {
      string = string + 'Vorname, ';
    }
    if (this.formGroup.controls.lastName.invalid) {
      string = string + 'Nachname, ';
    }
    if (this.formGroup.controls.userName.invalid) {
      string = string + 'Benutzername, ';
    }
    if (this.formGroup.controls.userPassword.invalid) {
      string = string + 'Passwort, ';
    }
    if (this.formGroup.controls.userStreet.invalid) {
      string = string + 'Straße, ';
    }
    if (this.formGroup.controls.userHouseNumber.invalid) {
      string = string + 'Hausnummer, ';
    }
    if (this.formGroup.controls.userPostalCode.invalid) {
      string = string + 'Postleitzahl, ';
    }
    if (this.formGroup.controls.userCity.invalid) {
      string = string + 'Ort, ';
    }
    if (this.formGroup.controls.userPhone.invalid) {
      string = string + 'Telefonnummer, ';
    }
    string = string.substring(0, string.length - 2);
    string = string + '.';
    return string;
  }

  /**
   * @description
   * Used to open the dialog to add a certified course.
   * After closing the dialog, the course will be added to the userCertifiedCourses array.
   */
  addCourse() {
    const dialogRef = this.dialog.open(EditUserDialogComponent, {
      width: '550px',
      data: { editMode: 'certifiedCourses' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null && result != '') {
        this.userCertifiedCourses.push({ name: result.name, acquiredAt: result.acquiredAt, file: result.file });
      }
    });
  }

  removeCourse(course: any) {
    this.userCertifiedCourses = this.userCertifiedCourses.filter((c) => c !== course);
  }
}

// how to get the image back from the buffer ==> keep this here for later use somewhere else
// const buffer = Buffer.from(answer.profilePicture);
// const blob = new Blob([buffer], {
//   type: 'image/jpeg',
// });
// let url = URL.createObjectURL(blob);
// let img = document.getElementById('fire-brigade-station-logo') as HTMLImageElement;
// img.src = url;
