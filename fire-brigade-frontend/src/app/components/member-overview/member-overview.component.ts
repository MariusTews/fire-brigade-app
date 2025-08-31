import { HttpClient } from '@angular/common/http';
import { Component, HostListener, OnInit } from '@angular/core';
import { AppComponent } from 'src/app/app.component';
import JoinFireBrigadeDto from 'src/dto/joinFireBrigadeDto';
import PostChatRequestDto from 'src/dto/postChatRequestDto';
import SetUserFireBrigadeDto from 'src/dto/setUserFireBrigadeDto';
import { environment } from 'src/environments/environment';
import { MemberListItem } from 'src/util/MemberListItem';

/**
 * @author Jannis Umbach
 * @description
 * displays two lists, one for members in the firebrigade and one for member requests of the firebrigade (only visible for user with postition 'Wehrleiter').
 */

@Component({
  selector: 'app-member-overview',
  templateUrl: './member-overview.component.html',
  styleUrls: ['./member-overview.component.css'],
})
/**
 * @module components/member-overview/MemberOverviewComponent
 */
export class MemberOverviewComponent implements OnInit {
  displayedColumns = ['name', 'position'];
  memberRequestList: MemberListItem[] = [];
  requests: any[] = []; // used to re-fill the list on screen orientation change
  memberList: MemberListItem[] = [];
  members: any[] = []; // used to re-fill the list on screen orientation change
  listSize: number = 1;
  showRequestList: boolean = false;
  userPosition: string = '';
  reducedButtons: boolean = false;

  /**
   *
   * @param appComponent instance of the AppComponent to get access to global functions
   * @param httpClient HttpClient to send requests to the backend
   */
  constructor(private appComponent: AppComponent, private httpClient: HttpClient) {
    this.getScreenSize();
  }

  /**
   *
   * @returns if the user is not authorized or not a member of a fire brigade.
   * @description
   * Checks if the user is authorized and a member of a fire brigade.
   * Sets the userPositions to the position of the user (after a small delay).
   * Adds dummy items to the lists to be able to get the list item height in computeListSize().
   * Adds an event listener to the screen orientation change event to re-fill the lists.
   * Calls getMemberRequests() and getMembers().
   */
  ngOnInit() {
    if (!this.appComponent.authorize()) {
      return;
    }
    if (!this.appComponent.checkFireBrigadeMembership()) {
      return;
    }
    // problem with getting userPosition from appComponent
    setTimeout(() => {
      this.userPosition = this.appComponent.getUserPosition();
    }, 500);

    // add dummy items to be able to get the list item height in computeListSize()
    this.memberList.push({ id: '', name: '', position: '' });
    this.memberRequestList.push({ id: '', name: '', position: '' });

    screen.orientation.addEventListener('change', (event) => {
      setTimeout(() => {
        this.fillMemberList(this.members);
        this.fillMemberRequestsList(this.requests);
      });
    });

    this.getMemberRequests();
    this.getMembers();
  }

  /**
   *
   * @param event event of the screen orientation change
   * @description
   * Checks if the screen width is smaller than 768px and sets reducedButtons to true if it is.
   */
  @HostListener('window:resize', ['$event'])
  getScreenSize(event?: any) {
    if (window.innerWidth < 768) {
      this.reducedButtons = true;
    } else {
      this.reducedButtons = false;
    }
  }

  /**
   * @description
   * Gets all members of the fire brigade from the backend.
   * Calls fillMemberList() with the result.
   */
  getMembers() {
    this.httpClient.get<any>(environment.baseurl + 'users').subscribe({
      next: (result) => {
        this.fillMemberList(result);
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

  /**
   *
   * @param members list of members of the fire brigade
   * @description
   * Fills the memberList with the members of the fire brigade.
   * Calls computeListSize() to compute the list size.
   * Calls padMemberList() to pad the list with dummy items if the list size is smaller than the list height.
   */
  fillMemberList(members: any[]) {
    this.members = members;
    this.memberList = [];
    for (let user of members) {
      if (user.fireBrigade == this.appComponent.getCookie('fireBrigadeId')) {
        this.memberList.push({
          id: user.userId,
          name: user.name.split(';')[0] + ' ' + user.name.split(';')[1],
          position: user.position,
        });
      }
    }
    this.computeListSize();
    if (this.memberList.length < this.listSize) {
      this.padMemberList();
    }
    this.memberList = [...this.memberList];
  }

  /**
   * @description
   * Adds dummy items to the memberList to ensure that the list height is always filled with items.
   */
  padMemberList() {
    for (let i = this.memberList.length; i < this.listSize; i++) {
      this.memberList.push({ id: '', name: '', position: '' });
    }
  }

  /**
   * @description
   * Gets all member requests of the fire brigade from the backend.
   * Calls getUserRequests() with the result.
   */
  getMemberRequests() {
    this.httpClient
      .get<any>(environment.baseurl + 'fire-brigade/requests/' + this.appComponent.getCookie('fireBrigadeId'))
      .subscribe({
        next: (result) => {
          this.getUserRequests(result);
        },
        error: (error) => {
          console.error(error);
        },
      });
  }

  /**
   *
   * @param userId id of the user to chat with
   * @description
   * Creates a chat with the user to the backend.
   * Calls routeTo() with the chat id from the backend.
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
   * @param userId id of the user to view the profile of
   * @description
   * Calls routeTo() with the userId.
   */
  onViewProfileDetailsButtonClicked(userId: string) {
    this.routeTo('member/' + userId);
  }

  /**
   *
   * @param result list of all member requests of the fire brigade
   * @description
   * Gets all users from the backend.
   * Filters the users to the ones with the ids from the member requests.
   * Calls fillMemberRequestsList() with the filtered users.
   */
  getUserRequests(result: any) {
    let userIds: String[] = [];
    for (let request of result) {
      userIds.push(request.userId);
    }

    this.httpClient.get<any>(environment.baseurl + 'users').subscribe({
      next: (result) => {
        let userRequests: any[] = [];
        for (let user of result) {
          if (userIds.includes(user.userId)) {
            userRequests.push(user);
          }
        }
        this.requests = [...userRequests];
        this.fillMemberRequestsList(userRequests);
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

  /**
   *
   * @param requests list of all member requests of the fire brigade
   * @description
   * Fills the memberRequestList with the member requests of the fire brigade.
   * Calls computeListSize() to compute the list size.
   * Calls padRequestList() to pad the list with dummy items if the list size is smaller than the list height.
   */
  fillMemberRequestsList(requests: any[]) {
    this.memberRequestList = [];
    for (let user of requests) {
      this.memberRequestList.push({
        id: user.userId,
        name: user.name.split(';')[0] + ' ' + user.name.split(';')[1],
        position: user.position,
      });
    }
    if (this.memberRequestList.length > 0) {
      this.showRequestList = true;
    } else {
      this.showRequestList = false;
    }
    this.memberRequestList = [...this.memberRequestList];
    this.computeListSize();
    if (this.memberRequestList.length < this.listSize) {
      this.padRequestList();
    }
  }

  /**
   *
   * @param userId id of the user to decline the request of
   * @description
   * Sends a request to the backend to decline the request of the user with the given id.
   * Reloads both lists after the request is complete.
   */
  declineRequest(userId: string) {
    let dto: JoinFireBrigadeDto = new JoinFireBrigadeDto();
    dto.userId = userId;
    dto.fireBrigadeId = this.appComponent.getCookie('fireBrigadeId');
    this.httpClient.post(environment.baseurl + 'fire-brigade/requests/decline', dto).subscribe({
      complete: () => {
        this.getMemberRequests();
        this.getMembers();
      },
    });
  }

  /**
   *
   * @param userId id of the user to accept the request of
   * @description
   * Sends a request to the backend to accept the request of the user with the given id.
   * If successful: Sends a request to the backend to set the user's fire brigade to the fire brigade of the user.
   * Reloads both lists after the requests are complete.
   */
  acceptRequest(userId: string) {
    let dto: SetUserFireBrigadeDto = new SetUserFireBrigadeDto();
    dto.userId = userId;
    dto.fireBrigadeId = this.appComponent.getCookie('fireBrigadeId');
    this.httpClient.post<any>(environment.baseurl + 'fire-brigade/requests/accept', dto).subscribe({
      next: (answer) => {
        if (answer.accepted) {
          this.httpClient.post<any>(environment.baseurl + 'users/setFireBrigade', dto).subscribe({
            complete: () => {
              this.getMemberRequests();
              this.getMembers();
            },
            error: (error) => {
              console.error(error);
            },
          });
        } else {
          this.getMemberRequests();
          this.getMembers();
        }
      },
    });
  }

  /**
   * @description
   * Adds dummy items to the memberRequestList to ensure that the list height is always filled with items.
   */
  padRequestList() {
    for (let i = this.memberRequestList.length; i < this.listSize; i++) {
      this.memberRequestList.push({ id: '', name: '', position: '' });
    }
  }

  /**
   * @description
   * Computes the list size based on the screen height and the list item height.
   */
  computeListSize() {
    const height: number = Math.floor(document.querySelector('#memberList')?.clientHeight!);
    const headerHeight: number = Math.floor(document.getElementsByClassName('list-header').item(0)?.clientHeight!);
    const itemHeight: number = Math.floor(document.getElementsByClassName('list-item').item(0)?.clientHeight!);
    this.listSize = Math.floor((height - headerHeight) / itemHeight);
  }

  public routeTo(route: string) {
    this.appComponent.routeTo(route);
  }

  /**
   *
   * @param id id of the user to check
   * @returns true if the given id is the id of the user, false otherwise
   * @description
   * Checks if the given id is the id of the user.
   */
  isOwnId(id: string): boolean {
    return id === this.appComponent.getUserId();
  }
}
