import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AppComponent } from 'src/app/app.component';
import LoginUserDto from 'src/dto/loginUserDto';
import { environment } from 'src/environments/environment';
import { TermsOfRightsModalComponent } from './modals/terms-of-rights-modal/terms-of-rights-modal.component';

/**
 * @author Jannis Umbach
 * @description
 * This component is in the most cases the start of the web application.
 * It contains the login form with input fields for a username and a password.
 * With the click on the login button the credentials will be checked in the backend and the the user will be logged in
 * after a successful verification.
 * With a click on the register button, the user will be redirected to the register page to create a new account.
 */

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
/**
 * @module components/home/HomeComponent
 */
export class HomeComponent implements OnInit {
  formGroup = new FormGroup({
    userName: new FormControl('', [Validators.required]),
    userPassword: new FormControl('', [Validators.required]),
  });
  loginFailed: boolean = false;
  loginError: boolean = false;

  /**
   *
   * @param {HttpClient} httpClient HttpClient to send requests to the backend
   * @param {AppComponent} appComponent instance of the AppComponent to get access to global functions
   * @param {MatDialog} dialog MatDialog, used to ensure that the user has accepted the terms of rights
   */
  constructor(private httpClient: HttpClient, private appComponent: AppComponent, public dialog: MatDialog) {}

  /**
   * @returns if the user is logged in ==> app component will route to overview
   */
  ngOnInit() {
    if (!this.appComponent.checkUserLoggedIn()) {
      return;
    }
  }

  /**
   * @description
   * Will be called if the user clicks on the login button.
   * It will check if the username and the password are not null.
   *
   * After successful response from the backend, the user will be informed about the terms of rights
   * if the user has not accepted the (maybe updated) terms of rights yet.
   * If the user not accepts the terms of rights, the user will be logged out.
   *
   * If the credentials are correct and the terms of rights are already accepted, the user will be logged in.
   * If the credentials are not correct, the user will be informed about the wrong credentials.
   *
   * After a successful login, the user will be redirected to the overview page and the userId / fireBrigadeId
   * will be set in the appComponent.
   */
  loginUser() {
    if (this.formGroup.controls.userName.value != null && this.formGroup.controls.userPassword.value != null) {
      const dto: LoginUserDto = {
        userName: this.formGroup.controls.userName.value,
        userPassword: this.formGroup.controls.userPassword.value,
      };
      this.httpClient.post<any>(environment.baseurl + 'users/login', dto).subscribe({
        next: (answer) => {
          if (answer != null) {
            if (answer.termsOfRightsActual == false) {
              const dialogRef = this.dialog.open(TermsOfRightsModalComponent, {
                width: '550px',
                data: { sourceRoute: 'home' },
              });
              dialogRef.afterClosed().subscribe((result) => {
                if (result.accepted == null) {
                } else if (result.accepted) {
                  this.httpClient
                    .post<any>(environment.baseurl + 'users/refreshTermsOfRights/' + answer.foundUser.userId, {})
                    .subscribe({
                      next: (updateResult) => {
                        if (updateResult.affected == 1) {
                          this.loginFailed = false;
                          this.loginError = false;
                          this.appComponent.setUserId(answer.foundUser.userId);
                          if (answer.foundUser.fireBrigade != null) {
                            this.appComponent.setFireBrigadeId(answer.foundUser.fireBrigade.fireBrigadeId);
                            this.routeTo('overview');
                          } else {
                            this.routeTo('searchFireBrigade');
                          }
                        } else {
                          console.log('Error on refresh terms of rights');
                        }
                      },
                      error: (error) => {
                        console.log(error);
                      },
                    });
                } else {
                  this.appComponent.routeTo('home');
                }
              });
            } else {
              this.loginFailed = false;
              this.loginError = false;
              this.appComponent.setUserId(answer.foundUser.userId);
              if (answer.foundUser.fireBrigade != null) {
                this.appComponent.setFireBrigadeId(answer.foundUser.fireBrigade.fireBrigadeId);
                this.appComponent.routeTo('overview');
              } else {
                this.appComponent.routeTo('searchFireBrigade');
              }
            }
          } else {
            this.loginFailed = true;
          }
        },
        error: (error) => {
          console.log('Error on login user', `${JSON.stringify(error, null, 3)}`);
          this.loginError = true;
        },
      });
    }
  }

  /**
   * @description
   * Will be called if the user clicks on the register button.
   * The user will be redirected to the register page.
   */
  createUser() {
    this.routeTo('createUser');
  }

  /**
   *
   * @description
   * Calls the routeTo function of the appComponent to route to the given route.
   * [test]{@link AppComponent#routeTo}
   * @param {string} route route to which the user will be redirected
   * @example
   * routeTo('overview');
   */
  public routeTo(route: string) {
    this.appComponent.routeTo(route);
  }
}
