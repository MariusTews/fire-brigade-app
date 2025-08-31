import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AppComponent } from 'src/app/app.component';
import CreateDeploymentDto from 'src/dto/createDeploymentDto';
import { environment } from 'src/environments/environment';

/**
 * @author Jannis Umbach
 * @description
 * This component is used to create a new deployment of the fire brigade.
 * Similar to the add-user component, this component contains a form with input fields for the deployment information
 * like title, location, date... This information will be sent to the backend to create a new deployment after a click on
 * the 'add deployment' button.
 */

@Component({
  selector: 'app-add-deployment',
  templateUrl: './add-deployment.component.html',
  styleUrls: ['./add-deployment.component.css'],
})

/**
 * @module components/add-deployment/AddDeploymentComponent
 */
export class AddDeploymentComponent implements OnInit {
  relatedUsers = new FormControl(');');
  users: any[] = [];
  selectedUsers: string[] = [];
  userSelectionText: string = 'Keine Benutzer ausgewählt';
  deploymentPictures: FileList | null = null;
  formGroup = new FormGroup({
    shortTitle: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z0-9 äöüÄÖÜß-]*'),
    ]),
    date: new FormControl('', [Validators.required]),
    street: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z äöüÄÖÜß-]*'),
    ]),
    houseNumber: new FormControl('', [
      Validators.required,
      Validators.maxLength(8),
      Validators.pattern('[0-9]*[a-z]*'),
    ]),
    city: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z äöüÄÖÜß-]*'),
    ]),
    postalCode: new FormControl('', [Validators.required, Validators.maxLength(8), Validators.pattern('[0-9]*')]),
    selectedUsers: new FormControl('', [Validators.required]),
    deploymentDescription: new FormControl('', [Validators.required, Validators.maxLength(2000)]),
  });

  /**
   *
   * @param appComponent instance of the AppComponent to get access to global functions
   * @param httpClient HttpClient to send requests to the backend
   */
  constructor(private appComponent: AppComponent, private httpClient: HttpClient) {}

  /**
   *
   * @returns if the user is logged in and in a fire brigade ==> app component will route to home if not
   * @description
   * This function will be called if the component is initialized. It checks if the user is logged in and
   * in a fire brigade. If both is true, all users of the fire brigade will be loaded from the backend and
   * the current date and time will be prefilled in the matching input field.
   */
  ngOnInit() {
    if (!this.appComponent.authorize()) {
      return;
    }
    if (!this.appComponent.checkFireBrigadeMembership()) {
      return;
    }
    this.getUsers();
    this.formGroup.controls.date.setValue(this.appComponent.getCurrentDateAndTime());
  }

  /**
   * @description
   * This function does a get request to the backend to get all users and filters for the users
   * which are in the same fire brigade as the current user.
   */
  getUsers() {
    this.httpClient.get(environment.baseurl + 'users').subscribe({
      next: (answer: any) => {
        this.users = answer
          .filter((user: any) => user.fireBrigade == this.appComponent.getCookie('fireBrigadeId'))
          .map((user: any) => ({
            id: user.userId,
            name: `${user.name.split(';')[0]} ${user.name.split(';')[1]}`,
          }));
      },
      error: (error) => {
        console.log('Error on get all users', `${JSON.stringify(error, null, 3)}`);
      },
    });
  }

  /**
   *
   * @param $event click event
   * @param user user which is clicked on
   * @description
   * This function is called if a user is selected in a dropdown menu. It toggles the selection of the user and
   * changes the text of the user selection text to the amount of selected users.
   * The event propagation is stopped to prevent the dropdown menu from closing.
   */
  selectUser($event: any, user: any) {
    $event.stopPropagation();
    $event.preventDefault();

    if (this.selectedUsers.includes(user.id)) {
      this.selectedUsers = this.selectedUsers.filter((selectedUser) => selectedUser != user.id);
    } else {
      this.selectedUsers.push(user.id);
    }

    if (this.selectedUsers.length > 0) {
      this.formGroup.controls.selectedUsers.setValue('filled');
      this.userSelectionText = this.selectedUsers.length + ' Benutzer ausgewählt';
    } else {
      this.formGroup.controls.selectedUsers.setValue('');
      this.userSelectionText = 'Keine Benutzer ausgewählt';
    }

    if ($event.target) {
      $event.currentTarget.classList.toggle('selected');
    }
  }

  /**
   *
   * @param evt click event
   * @description
   * The user has the option to upload one ore multiple pictures of the deployment.
   * After confirming the selection this function is called. It filters the files for png and jpeg files
   * and saves them in the deploymentPictures variable. Also the file upload text is updated.
   */
  handleFileInputChange(evt: any) {
    const list: any = [];
    for (let file of evt.target.files) {
      if (file.type === 'image/png' || file.type === 'image/jpeg') {
        list.push(file);
      }
    }
    this.deploymentPictures = list;

    document.getElementById('file-upload-text')!.innerHTML =
      this.deploymentPictures?.length == 0
        ? 'Keine Datei ausgewählt'
        : this.deploymentPictures?.length + ' Dateien ausgewählt';
  }

  /**
   * @description
   * This function is called if the user clicks on the 'add deployment' button.
   * It creates a new deployment dto with the information from the input fields and sends it to the backend.
   * If the deployment is created successfully, a post request for every picture is made to store
   * the pictures also in the database.
   */
  addDeployment() {
    let dto: CreateDeploymentDto = {
      deploymentTitle: this.formGroup.controls.shortTitle.value || '',
      location:
        this.formGroup.controls.street.value +
        ';' +
        this.formGroup.controls.houseNumber.value +
        ';' +
        this.formGroup.controls.postalCode.value +
        ';' +
        this.formGroup.controls.city.value,
      description: this.formGroup.controls.deploymentDescription.value || '',
      date: new Date(this.formGroup.controls.date.value || '').toISOString(),
      user: this.selectedUsers,
      fireBrigadeId: this.appComponent.getCookie('fireBrigadeId'),
    };

    this.httpClient.post<any>(environment.baseurl + 'deployments/add-deployment', dto).subscribe({
      next: (answer: any) => {
        if (answer != null) {
          if (this.deploymentPictures != null) {
            // make a post request for every picture
            for (let i = 0; i < this.deploymentPictures.length; i++) {
              let fd = new FormData();
              fd.append('picture', this.deploymentPictures[i], this.deploymentPictures[i].name);
              this.httpClient
                .post<any>(environment.baseurl + 'deployments/' + answer.deploymentId + '/picture', fd)
                .subscribe({
                  next: (answer: any) => {
                    this.routeTo('overview');
                  },
                  error: (error) => {
                    console.log('Error on add deployment picture', `${JSON.stringify(error, null, 3)}`);
                  },
                });
            }
          } else {
            this.routeTo('overview');
          }
        }
      },
      error: (error) => {
        console.log('Error on add deployment', `${JSON.stringify(error, null, 3)}`);
      },
    });
  }

  routeTo(route: string) {
    this.appComponent.routeTo(route);
  }

  /**
   *
   * @description
   * This function is called when the user hovers over the add deployment button. This
   * button shows a matTooltip with the information which input fields are invalid.
   * @returns string which contains a user information which input fields are invalid
   */
  getInvalidFields(): string {
    let string: string = 'Folgende Werte sind ungültig: ';
    if (this.formGroup.controls.shortTitle.invalid) {
      string = string + 'Kurztitel, ';
    }
    if (this.formGroup.controls.street.invalid) {
      string = string + 'Straße, ';
    }
    if (this.formGroup.controls.houseNumber.invalid) {
      string = string + 'Hausnummer, ';
    }
    if (this.formGroup.controls.postalCode.invalid) {
      string = string + 'Postleitzahl, ';
    }
    if (this.formGroup.controls.city.invalid) {
      string = string + 'Ort, ';
    }
    if (this.formGroup.controls.selectedUsers.invalid) {
      string = string + 'Benutzer, ';
    }
    if (this.formGroup.controls.deploymentDescription.invalid) {
      string = string + 'Einsatzbeschreibung, ';
    }
    string = string.substring(0, string.length - 2);
    string = string + '.';
    return string;
  }
}
