import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AppComponent } from 'src/app/app.component';
import { environment } from 'src/environments/environment';
import { Buffer } from 'buffer';
import PostChatRequestDto from 'src/dto/postChatRequestDto';
import User from 'src/model/user';

/**
 * @author Jannis Umbach
 * @description
 * This component is used to display the profile of a member. It contains several informations of the member like
 * name, address, phone number, position, license, last login and amount of logins.
 */

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css'],
})
/**
 * @module components/member/MemberComponent
 */
export class MemberComponent implements OnInit {
  user: any = {};
  displayedUser: any = {};

  /**
   *
   * @param appComponent instance of the AppComponent to get access to global functions
   * @param router Router to to get information about the current route
   * @param httpClient HttpClient to send requests to the backend
   */
  constructor(private appComponent: AppComponent, private router: Router, private httpClient: HttpClient) {}

  /**
   * @returns if the user is not authorized or not a member of a fire brigade
   * @description
   * Is called when the component is initialized.Checks if the user is authorized and if he is a member of a fire brigade.
   * If the user is authorized and a member of a fire brigade, the user is loaded from the backend
   */
  ngOnInit() {
    if (!this.appComponent.authorize()) {
      return;
    }
    if (!this.appComponent.checkFireBrigadeMembership()) {
      return;
    }
    this.loadUser();
  }

  /**
   * @description
   * Sends a request to the backend to get the user with the id from the url.
   * If the request was successful, the user is saved in the user variable and 3 functions process the data.
   */
  loadUser() {
    let url = this.router.url.split('/');
    let userId = url[url.length - 1];

    this.httpClient.get(environment.baseurl + 'users/' + userId).subscribe({
      next: (result: any) => {
        this.user = result.user;
        this.separateStrings(result.user);
        this.setProfilePicture();
        this.setlicenseAndLoginInfo();
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  /**
   * @description
   * Sends a request to the backend to get the license of the user.
   * If the request was successful, the license is saved in the displayedUser variable.
   */
  setlicenseAndLoginInfo() {
    console.log(this.user);
    this.httpClient.get(environment.baseurl + 'license/' + this.user.license.licenseId).subscribe({
      next: (result: any) => {
        console.log(result);
        if (new Date(result.validUntil) < new Date()) {
          this.displayedUser.license = 'abgelaufen';
        } else {
          this.displayedUser.license = 'Ja (bis ' + new Date(result.validUntil).toLocaleDateString() + ')';
        }
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  /**
   * @description
   * Sets the profile picture of the user. If the user has no profile picture, a placeholder is set.
   */
  setProfilePicture() {
    if (this.user.profilePicture != null) {
      const buffer = Buffer.from(this.user.profilePicture);
      const blob = new Blob([buffer], {
        type: 'image/jpeg',
      });
      let url = URL.createObjectURL(blob);
      let img = document.getElementById('profile-picture') as HTMLImageElement;
      img.src = url;
    } else {
      let img = document.getElementById('profile-picture') as HTMLImageElement;
      img.src = '../assets/img/profile-picture-placeholder.png';
    }
  }

  /**
   *
   * @param user User Object from the backend
   * @description
   * Splits the name and address of the user and saves it in the displayedUser variable.
   * Creates a new object for the displayedUser variable
   */
  separateStrings(user: User) {
    this.displayedUser = {
      name: user.name.split(';')[0] + ' ' + user.name.split(';')[1],
      streetAndNumber: user.address.split(';')[0] + ' ' + user.address.split(';')[1],
      postalCodeAndCity: user.address.split(';')[2] + ' ' + user.address.split(';')[3],
      username: user.username,
      position: user.position,
      phone: user.telephoneNumber,
      license: '',
      lastLogin: user.lastLogin != '' ? new Date(user.lastLogin).toLocaleDateString() : 'Nie eingeloggt',
      amountOfLogins: user.amountOfLogins,
    };
  }

  /**
   *
   * @param userId Id of the user to start a chat with
   * @description
   * Sends a request to the backend to create a new chat with the user with the given id.
   * If the request was successful, the user is redirected to the chat.
   */
  onChatButtonClicked(userId: string) {
    const dto: PostChatRequestDto = {
      members: [this.appComponent.getUserId(), userId],
    };
    this.httpClient.post<any>(environment.baseurl + 'chat', dto).subscribe({
      next: (answer) => this.appComponent.routeTo('/chat/' + answer.id),
      error: (error) => console.log('Error in post chat', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   *
   * @param id Id of the user to check if it is the own id
   * @returns true if the id is the own id of the user, false if not
   * @description
   * Checks if the given id is the own id of the user.
   */
  isOwnId(id: string): boolean {
    return id === this.appComponent.getUserId();
  }

  /**
   *
   * @param course course to show the pdf of (user clicked on 'view' icon)
   * @description
   * Opens a new tab with the pdf of the given course
   */
  showPDF(course: any) {
    const buffer = Buffer.from(course.file);
    const blob = new Blob([buffer], {
      type: 'application/pdf',
    });
    let url = URL.createObjectURL(blob);
    window.open(url);
  }
}
