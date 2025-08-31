import { MediaMatcher } from '@angular/cdk/layout';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import Constants from 'src/util/constants';
import { Buffer } from 'buffer';
import { MatDialog } from '@angular/material/dialog';
import { TermsOfRightsModalComponent } from './components/home/modals/terms-of-rights-modal/terms-of-rights-modal.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'fire-brigade-frontend';
  showNavBar: boolean = false;
  mobileQuery: MediaQueryList;
  username: string = '';
  fireBrigadeName: string = '';
  userPosition: string = '';
  currentDate: string = '';
  url: string = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private httpClient: HttpClient,
    changeDetectorRef: ChangeDetectorRef,
    media: MediaMatcher,
    public dialog: MatDialog
  ) {
    this.mobileQuery = media.matchMedia('(max-width: 1000px)');
    this._mobileQueryListener = () => changeDetectorRef.detectChanges();
    this.mobileQuery.addListener(this._mobileQueryListener);
  }

  ngOnInit() {
    this.updateNavBar();
  }

  ngOnDestroy(): void {
    this.mobileQuery.removeListener(this._mobileQueryListener);
  }

  private _mobileQueryListener: () => void;

  public updateNavBar() {
    const oldUrl: string = this.url;
    this.route.url.subscribe(() => {
      if (oldUrl !== '') {
        document.getElementById(oldUrl + '-icon')?.classList.remove('color-dark-red');
        document.getElementById(oldUrl + '-text')?.classList.remove('color-dark-red');
      }
      this.url = window.location.pathname.split('/')[1]; // split to only get first route section (no id's etc.)
      if (!Constants.COMPONENTS_WITHOUT_NAVBAR.includes(this.url)) {
        this.enableNavBar();
      } else {
        this.removeNavBar();
      }
    });
  }

  public enableNavBar() {
    this.showNavBar = true;
    document.getElementById(this.url + '-icon')?.classList.add('color-dark-red');
    document.getElementById(this.url + '-text')?.classList.add('color-dark-red');
  }

  public removeNavBar() {
    this.showNavBar = false;
    document.getElementById(this.url + '-icon')?.classList.remove('color-dark-red');
    document.getElementById(this.url + '-text')?.classList.remove('color-dark-red');
  }

  public getUserId() {
    return this.getCookie('userId');
  }

  public setUserId(id: string) {
    document.cookie = `userId=${id}`;
  }

  public getFireBrigadeId() {
    return this.getCookie('fireBrigadeId');
  }

  public setFireBrigadeId(id: string) {
    document.cookie = `fireBrigadeId=${id}`;
  }

  public getUserPosition(): string {
    return this.userPosition;
  }

  public authorize(): boolean {
    if (this.getCookie('userId') === '') {
      this.routeTo('/home');
      return false;
    } else if (this.getCookie('userId') !== '' && this.username === '') {
      this.setUserInfo(this.getCookie('userId'));
    }

    //check if user is member of a fire brigade
    if (this.getCookie('fireBrigadeId') !== '' && this.fireBrigadeName === '') {
      this.setFireBrigadeInfo(this.getCookie('fireBrigadeId'));
    }
    return true;
  }

  public checkUserLoggedIn(): boolean {
    if (this.getCookie('userId') !== '') {
      this.routeTo('/overview');
      return false;
    }
    return true;
  }

  private setUserInfo(userId: string) {
    this.httpClient.get<any>(environment.baseurl + 'users/' + userId).subscribe({
      next: (answer) => {
        if (answer.termsOfRightsActual == false) {
          const dialogRef = this.dialog.open(TermsOfRightsModalComponent, {
            width: '550px',
            data: { sourceRoute: 'overview' },
          });
          dialogRef.afterClosed().subscribe((result) => {
            if (result.accepted == null) {
            } else if (result.accepted) {
              this.httpClient
                .post<any>(environment.baseurl + 'users/refreshTermsOfRights/' + answer.user.userId, {})
                .subscribe({
                  next: (updateResult) => {
                    console.log(answer);
                    if (updateResult.affected == 1) {
                      this.username = answer.user.name.split(';')[0];
                      this.userPosition = answer.user.position;
                      if (answer.user.profilePicture !== null) {
                        const buffer = Buffer.from(answer.user.profilePicture);
                        const blob = new Blob([buffer], {
                          type: 'image',
                        });
                        let url = URL.createObjectURL(blob);
                        let img = document.getElementById('profilePicture') as HTMLImageElement;
                        img.src = url;
                      }
                      this.currentDate = new Date().toLocaleDateString(); // not the optimal position to set the date, but otherwise there is a error
                    } else {
                      console.log('Error on refresh terms of rights');
                    }
                  },
                  error: (error) => {
                    console.log(error);
                  },
                });
            } else {
              this.logout();
            }
          });
        } else {
          this.username = answer.user.name.split(';')[0];
          this.userPosition = answer.user.position;
          if (answer.user.profilePicture !== null) {
            const buffer = Buffer.from(answer.user.profilePicture);
            const blob = new Blob([buffer], {
              type: 'image',
            });
            let url = URL.createObjectURL(blob);
            let img = document.getElementById('profilePicture') as HTMLImageElement;
            img.src = url;
          }
          this.currentDate = new Date().toLocaleDateString(); // not the optimal position to set the date, but otherwise there is a error
        }
      },
      error: (error) => console.log('Error on get user', `${JSON.stringify(error, null, 3)}`),
    });
  }

  public checkFireBrigadeMembership(): boolean {
    if (this.getCookie('fireBrigadeId') === '') {
      this.routeTo('/searchFireBrigade');
      return false;
    }
    return true;
  }

  public setFireBrigadeInfo(id: string) {
    this.httpClient.get<any>(environment.baseurl + 'fire-brigade/' + id).subscribe({
      next: (answer) => {
        this.fireBrigadeName = answer.name;
      },
      error: (error) => console.log('Error on get fire brigade', `${JSON.stringify(error, null, 3)}`),
    });
  }

  public getCookie(cookieName: string) {
    let name = cookieName + '=';
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) == ' ') {
        c = c.substring(1);
      }
      if (c.indexOf(name) == 0) {
        return c.substring(name.length, c.length);
      }
    }
    return '';
  }

  public getCurrentDate(): string {
    const date = new Date();
    const year = date.getFullYear();
    const month = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1; // apparently months start at 0 here...
    const day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate();
    return year + '-' + month + '-' + day;
  }

  public getCurrentDateAndTime(): string {
    const date = new Date();
    const hours = date.getHours() < 10 ? '0' + date.getHours() : date.getHours();
    const minutes = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes();
    return this.getCurrentDate() + 'T' + hours + ':' + minutes;
  }

  public routeTo(route: string) {
    this.router.navigate([route]).finally(() => this.updateNavBar());
  }

  public logout() {
    document.cookie.split(';').forEach(function (c) {
      document.cookie = c.replace(/^ +/, '').replace(/=.*/, '=;expires=' + new Date().toUTCString() + ';path=/');
    });
    this.userPosition = '';
    this.username = '';
    this.fireBrigadeName = '';
    this.currentDate = '';
    this.routeTo('home');
  }
}
