import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MapInfoWindow, MapMarker } from '@angular/google-maps';
import { AppComponent } from 'src/app/app.component';
import ConfirmCreateRequestDto from 'src/dto/confirmCreateRequestDto';
import JoinFireBrigadeDto from 'src/dto/joinFireBrigadeDto';
import { environment } from 'src/environments/environment';
import { MarkerProperties } from 'src/util/MarkerProperties';
import Constants from 'src/util/constants';
import FireBrigadeListItem from 'src/util/fireBrigadeListItem';

/**
 * @author Marius Tews
 * This component provides the functionality to see all the existing fire brigades and
 * the current requests for new fire brigades. They are shown on a map with markers
 * and also in a list. It is possible to filter them by state and district.
 * Fire brigade requests can be confirmed (to create a fire brigade a request needs
 * to be confirmed three times), and a user can send a join request for a fire brigade.
 * Finally there is also a button to get to the create fire brigade component, to be able
 * to create a new fire brigade.
 */

@Component({
  selector: 'app-search-fire-brigade',
  templateUrl: './search-fire-brigade.component.html',
  styleUrls: ['./search-fire-brigade.component.css'],
})
/**
 * @module components/search-fire-brigade/SearchFireBrigadeComponent
 */
export class SearchFireBrigadeComponent implements OnInit {
  selectedListItem: FireBrigadeListItem = new FireBrigadeListItem();
  buttonText: string = '';
  showJoinButton: boolean = false;
  showButtonIcon: boolean = true;
  disableJoinButton: boolean = false;
  selectedState: string = Constants.STATE_STRING;
  selectedDistrict: string = Constants.DISTRICT_STRING;
  states: string[] = Array.from(Constants.STATE_DISTRICT_MAP.keys());
  disableDistricts: boolean = true;
  showResetIcon: boolean = false;
  items: FireBrigadeListItem[] = []; // all items
  listEntries: any[] = []; // displayed items
  displayedColumns = ['fireBrigade'];
  listSize: number = 1;
  mapZoom = 12;
  defaultLocation: google.maps.LatLngLiteral = {
    lat: 51.312801,
    lng: 9.481544,
  };
  center: google.maps.LatLngLiteral = this.defaultLocation;
  markers: MarkerProperties[] = [];

  /**
   * @param http Http client used to send requests to the backend.
   * @param appComponent Instance of the AppComponent to get access to global functions.
   */
  constructor(private http: HttpClient, private appComponent: AppComponent) {}

  /**
   * Starting point of the component. Ensures that the user is logged in.
   * Initializes the screen orientation listener and the map and list of
   * fire brigades.
   * @returns If the user is not logged in, the method will directly return.
   */
  ngOnInit() {
    if (!this.appComponent.authorize()) {
      return;
    }

    // add a dummy item to be able to get the list item height in computeListSize()
    this.listEntries = [new FireBrigadeListItem()];

    this.getListItems();
    // sets position to Germany
    this.selectArea();

    screen.orientation.addEventListener('change', (event) => {
      setTimeout(() => {
        this.updateList();
      });
    });
  }

  /**
   * Gets the fire brigade list items from the backend. This contains
   * all fire brigades and all fire brigade requests. Reselects an item
   * if it was previously selected and adds the corresponding fire brigade
   * markers on the map.
   */
  getListItems() {
    this.http.get<FireBrigadeListItem[]>(environment.baseurl + 'fire-brigade').subscribe({
      next: (answer) => {
        this.items = answer;
        this.updateList();
        // re-select list item if one was selected before (to update confirmations)
        if (this.selectedListItem.id !== undefined) {
          this.items.forEach((item) => {
            if (item.id === this.selectedListItem.id) {
              this.selectListItem(item);
            }
          });
        }
        this.addMarkers();
      },
      error: (error) => console.log('Error on get fire brigades ', `${JSON.stringify(error, null, 3)}`),
      complete: () => {},
    });
  }

  /**
   * Updates the list to display the items matching the state and district selection.
   * Fills up remaining space in the list with empty items.
   */
  updateList() {
    let list: FireBrigadeListItem[] = [];
    if (this.selectedState === Constants.STATE_STRING && this.selectedDistrict === Constants.DISTRICT_STRING) {
      for (let item of this.items) {
        list.push(item);
      }
    } else if (this.selectedState !== Constants.STATE_STRING && this.selectedDistrict === Constants.DISTRICT_STRING) {
      this.items.forEach((item) => {
        if (item.state === this.selectedState) {
          list.push(item);
        }
      });
    } else {
      this.items.forEach((item) => {
        if (item.state === this.selectedState && item.district === this.selectedDistrict) {
          list.push(item);
        }
      });
    }
    this.computeListSize();
    const size: number = list.length;
    if (size < this.listSize) {
      for (let i = 0; i < this.listSize - size; i++) {
        list.push(new FireBrigadeListItem());
      }
    }
    this.listEntries = list;
  }

  /**
   * Computes the amount of items necessary to fill up all the space which is
   * reserved for the list, but not more.
   */
  computeListSize() {
    const height: number = Math.floor(document.querySelector('#table-wrapper')?.clientHeight!);
    const headerHeight: number = Math.floor(document.querySelector('#list-header')?.clientHeight!);
    const itemHeight: number = Math.floor(document.getElementsByClassName('list-item').item(0)?.clientHeight!);
    this.listSize = Math.floor((height - headerHeight) / itemHeight);
  }

  /**
   * Selects a list item. Adapts the selection window to fit the selected item.
   * Selects the marker on the map which corresponds to the selected fire brigade.
   * @param item List item to be selected.
   */
  selectListItem(item: FireBrigadeListItem) {
    if (item.id !== undefined) {
      this.selectedListItem = item;
      this.buttonText = item.created
        ? Constants.JOIN_STRING
        : Constants.CONFIRM_STRING + ' ' + item.confirmations!.length + '/3';
      this.showJoinButton = !this.appComponent.checkFireBrigadeMembership() || !item.created;
      this.disableJoinButton =
        !item.created &&
        (item.creator === this.appComponent.getUserId() || item.confirmations!.includes(this.appComponent.getUserId()));
      this.showButtonIcon = true;
      this.selectMarker(item.id);
    }
  }

  /**
   * Gets a list items which is identified by the given id.
   * @param id Id of the item to be returned.
   * @returns The item which matches the id. If there is none, it returns a new empty item.
   */
  getItemById(id: string) {
    for (let item of this.items) {
      if (item.id === id) {
        return item;
      }
    }
    return new FireBrigadeListItem();
  }

  /**
   * Gets the list header string, which should display the current
   * state and district selection.
   * @returns A string to be used as list header, which contains the current state and district selection.
   */
  getListHeader(): string {
    if (this.selectedState === Constants.STATE_STRING && this.selectedDistrict === Constants.DISTRICT_STRING) {
      return 'Alle Feuerwehren';
    } else if (this.selectedState !== Constants.STATE_STRING && this.selectedDistrict === Constants.DISTRICT_STRING) {
      return 'Alle Feuerwehren in ' + this.selectedState;
    } else {
      return 'Alle Feuerwehren in ' + this.selectedState + ', ' + this.selectedDistrict;
    }
  }

  /**
   * Resets the list and map when the state and district selection is reset to default.
   */
  resetList() {
    this.selectedState = Constants.STATE_STRING;
    this.selectedDistrict = Constants.DISTRICT_STRING;
    this.disableDistricts = true;
    this.updateList();
    this.selectArea();
    this.showResetIcon = false;
  }

  /**
   * If the current selected list item corresponds to a fire brigade request,
   * a request will be sent to the backend to confirm this fire brigade request.
   * Otherwise a join request will be sent for the selected fire brigade.
   */
  confirmOrJoin() {
    const id: string = this.selectedListItem.id;
    if (!this.selectedListItem.created) {
      const dto: ConfirmCreateRequestDto = {
        userId: this.appComponent.getUserId(),
        fireBrigadeId: id,
      };
      this.http.post<any>(environment.baseurl + 'fire-brigade/confirm', dto).subscribe({
        next: (answer) => {
          if (answer.joined) {
            this.appComponent.setFireBrigadeId(id);
            this.appComponent.routeTo('/overview');
          }
          this.getListItems();
        },
        error: (error) => console.log('Error on post confirm ', `${JSON.stringify(error, null, 3)}`),
      });
    } else {
      const dto: JoinFireBrigadeDto = {
        userId: this.appComponent.getUserId(),
        fireBrigadeId: id,
      };
      this.http.post(environment.baseurl + 'fire-brigade/join', dto).subscribe({
        complete: () => {
          this.buttonText = Constants.REQUEST_SENT_STRING;
          this.showButtonIcon = false;
          this.disableJoinButton = true;
        },
        error: (error) => console.log('Error on post join ', `${JSON.stringify(error, null, 3)}`),
      });
    }
  }

  /**
   * Selects a state given as parameter. Updates the map and list accordingly.
   * @param state State to be selected.
   * @example
   * selectState('Hessen');
   */
  selectState(state: string) {
    this.selectedState = state;
    if (Constants.STATES_WITHOUT_DISTRICTS.includes(state)) {
      this.disableDistricts = true;
      this.selectedDistrict = state;
    } else {
      this.disableDistricts = false;
      this.selectedDistrict = Constants.DISTRICT_STRING;
    }
    this.showResetIcon = true;
    this.updateList();
    this.selectArea();
  }

  /**
   * Selects a district given as parameter. Updates the map and list accordingly.
   * @param district District to be selected.
   * @example
   * selectDistrict('Schwalm-Eder-Kreis');
   */
  selectDistrict(district: string) {
    this.selectedDistrict = district;
    this.updateList();
    this.selectArea();
  }

  /**
   * Gets all the districts corresponding to the given state from the Constants.
   * @param state State from which all districts should be returned.
   * @returns All districts corresponding to the given state as a list.
   * @example
   * getDistricts('Hessen');
   */
  getDistricts(state: string): string[] | undefined {
    return Constants.STATE_DISTRICT_MAP.get(state);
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

  /**
   * Adds a line break to the given address for it to be displayed properly.
   * @param address Address to be tranformed.
   * @returns The given Address with a line break after the comma.
   * @example
   * transformAddress('Musterstraße 1, 12345 Musterstadt');
   */
  transformAddress(address: string): string {
    return address?.replace(',', ', \n');
  }

  /**
   * Gets the text for the amount of members of a selected fire brigade.
   * @returns A string displaying the amount of members of a fire brigade. If the selected item is a request, it returns an empty string.
   */
  getMembersText(): string {
    return this.selectedListItem.created ? Constants.MEMBERS_STRING + this.selectedListItem.members : '';
  }

  /**
   * Gets the text for the amount of deployments of a selected fire brigade.
   * @returns A string displaying the amount of deployments of a fire brigade. If the selected item is a request, it returns an empty string.
   */
  getDeploymentsText(): string {
    return this.selectedListItem.created ? Constants.DEPLOYMENTS_STRING + this.selectedListItem.deployments : '';
  }

  /**
   * Gets the text for the type of a fire brigade.
   * @returns A string displaying the type of the selected fire brigade.
   */
  getTypeText(): string {
    // It needs to be checked whether the item is not an empty dummy item
    // (if it has an id), otherwise this will be triggered when clicking on
    // an empty item.
    return this.selectedListItem.id
      ? this.selectedListItem.voluntary
        ? Constants.TYPE_STRING + ': ' + Constants.VOLUNTARY_STRING
        : Constants.TYPE_STRING + ': ' + Constants.PROFESSIONAL_STRING
      : '';
  }

  /**
   * Adds a marker for every fire brigade list item on the map by
   * using the Google Maps API.
   */
  addMarkers(): void {
    let geocoder = new google.maps.Geocoder();
    this.items.forEach((item) => {
      geocoder
        .geocode({
          address: item.address,
        })
        .then(
          (result: any) => {
            const marker: MarkerProperties = {
              position: {
                lat: result.results[0].geometry.location.lat(),
                lng: result.results[0].geometry.location.lng(),
              },
              label: {
                color: 'white',
                text: ' ',
              },
              title: item.name + ': \n' + item.address,
              id: item.id,
              options: { clickable: true, icon: 'assets/img/fire-station.png' },
            };
            this.markers.push(marker);
          },
          (error) => {}
        );
    });
  }

  /**
   * Selects a marker identified by the given id.
   * @param id Id of the marker to be selected. Corresponds to the fire brigade id.
   */
  selectMarker(id: string) {
    this.markers.forEach((marker) => {
      if (marker.id === id) {
        this.center = marker.position;
        this.mapZoom = 15;
      }
    });
  }

  /**
   * Selects an area on the map according to the current state and district
   * selection. Also updates the map zoom.
   */
  selectArea() {
    let geocoder = new google.maps.Geocoder();
    let address: string = '';
    if (this.selectedState === Constants.STATE_STRING && this.selectedDistrict === Constants.DISTRICT_STRING) {
      address = Constants.GERMANY;
      this.mapZoom = 7;
    } else if (this.selectedState !== Constants.STATE_STRING && this.selectedDistrict === Constants.DISTRICT_STRING) {
      address = this.selectedState;
      this.mapZoom = 8;
    } else {
      address = this.selectedState + ', ' + this.selectedDistrict;
      this.mapZoom = 10;
    }

    geocoder
      .geocode({
        address: address,
      })
      .then(
        (result: any) => {
          this.center = {
            lat: result.results[0].geometry.location.lat(),
            lng: result.results[0].geometry.location.lng(),
          };
        },
        (error) => {}
      );
  }

  /**
   * Opens on info window for a fire brigade marker on the map, when
   * it is clicked on.
   * @param marker Marker to be opened the info window for.
   * @param infoWindow Instance of an info window which should be opened.
   */
  openInfoWindow(marker: MapMarker, infoWindow: MapInfoWindow) {
    infoWindow.open(marker);
  }

  /**
   * Checks whether the user has the leader position (Wehrleiter/in).
   * @returns True if the user has the leader position, otherwise False.
   */
  isLeader(): boolean {
    return this.appComponent.getUserPosition() === Constants.LEADER_RANK;
  }

  /**
   * Disables the create fire brigade button if the user is not a leader,
   * already member of a fire brigade, or already created a fire brigade request.
   * @returns True if the user is allowed to create a new fire brigade request, otherwise False.
   */
  disableCreateButton(): boolean {
    for (let item of this.items) {
      if (!item.created) {
        if (item.creator === this.appComponent.getUserId()) {
          return true;
        }
      }
    }
    return !this.isLeader() || this.appComponent.getFireBrigadeId() != '';
  }
}
