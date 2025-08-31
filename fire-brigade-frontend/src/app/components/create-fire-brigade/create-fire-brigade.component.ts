import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, UntypedFormControl } from '@angular/forms';
import { AppComponent } from 'src/app/app.component';
import CreateFireBrigadeDto from 'src/dto/createFireBrigadeDto';
import { environment } from 'src/environments/environment';
import Constants from 'src/util/constants';

/**
 * @author Marius Tews
 * This component provides the functionality to create a new fire brigade request. In the
 * search fire brigade page a created fire brigade request then needs to be confirmed by
 * other users in order to fully create a fire brigade.
 *
 * The page contains of all the necessary inputs for the information that is needed to
 * create a fire brigade request. If there is one or more other fire brigades in the
 * near of the given address, then there will be a message that informs the user about it,
 * in order to prevent duplicate entries.
 */

@Component({
  selector: 'app-create-fire-brigade',
  templateUrl: './create-fire-brigade.component.html',
  styleUrls: ['./create-fire-brigade.component.css'],
})
/**
 * @module components/create-fire-brigade/CreateFireBrigadeComponent
 */
export class CreateFireBrigadeComponent implements OnInit {
  selectedState: string = Constants.STATE_STRING;
  selectedDistrict: string = Constants.DISTRICT_STRING;
  states: string[] = Array.from(Constants.STATE_DISTRICT_MAP.keys());
  disableDistricts: boolean = true;
  fireBrigadeType: string = Constants.TYPE_STRING;
  types: string[] = [Constants.VOLUNTARY_STRING, Constants.PROFESSIONAL_STRING];
  confirm: boolean = false;

  formGroup = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.maxLength(48),
      Validators.pattern('[A-Za-z äöüÄÖÜß-]*'),
    ]),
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
    postalCode: new FormControl('', [Validators.required, Validators.maxLength(8), Validators.pattern('[0-9]*')]),
    place: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z äöüÄÖÜß-]*'),
    ]),
    state: new FormControl('', [Validators.required]),
    district: new FormControl('', [Validators.required]),
    voluntary: new UntypedFormControl('', [Validators.required]),
  });

  /**
   * @param appComponent Instance of the AppComponent to get access to global functions.
   * @param http Http client used to send requests to the backend.
   */
  constructor(private http: HttpClient, private appComponent: AppComponent) {}

  /**
   * Starting point of the component, which ensures that the user is logged in and has the leader position (Wehrleiter/in).
   * @returns If the user does not have the leader position (Wehrleiter/in) or is not even logged in, the method will directly return.
   */
  ngOnInit() {
    // Doing this check first (before authorizing) will prevent anybody from entering this component by typing the url directly,
    // as the user position will only be set in the authorize() method from the app component below.
    // This way you can only access this component from the SearchFireBrigadeComponent (as the user position is already set there).
    // The button which leads to this component is disabled when the user is not allowed to create a fire brigade request, therefore
    // this implementation removes the necessity to do this check here too.
    if (!(this.appComponent.getUserPosition() === 'Wehrleiter/in')) {
      this.appComponent.routeTo('/searchFireBrigade');
      return;
    }
    if (!this.appComponent.authorize()) {
      return;
    }
  }

  /**
   * Selects the given state in the dropdown menu and ensures that the district dropdown
   * menu will adapt accordingly (some states have no districts).
   * @param state State to be selected (can only be selected from dropdown menu).
   * @example
   * selectState('Hessen');
   */
  selectState(state: string) {
    this.selectedState = state;
    this.formGroup.controls.state.setValue(state);
    if (Constants.STATES_WITHOUT_DISTRICTS.includes(state)) {
      this.disableDistricts = true;
      this.selectedDistrict = state;
      this.formGroup.controls.district.setValue(state);
    } else {
      this.disableDistricts = false;
      this.selectedDistrict = Constants.DISTRICT_STRING;
      this.formGroup.controls.district.setValue(null);
    }
  }

  /**
   * Selects the given district in the district dropdown menu.
   * @param district District to be selected (can only be selected from the dropdown menu).
   * @example
   * selectDistrict('Schwalm-Eder-Kreis');
   */
  selectDistrict(district: string) {
    this.selectedDistrict = district;
    this.formGroup.controls.district.setValue(district);
  }

  /**
   * Returns all the districts which are in the state given as parameter. Used to
   * fill the district dropdown menu with the correct choices when a state is selected.
   * @param state State from which all districts should be returned.
   * @returns All the districts that are in the given state. Takes them from a map which is stored in the Constants.
   * @example
   * getDistricts('Hessen');
   */
  getDistricts(state: string): string[] | undefined {
    return Constants.STATE_DISTRICT_MAP.get(state);
  }

  /**
   * Selects the given fire brigade type.
   * @param type Type to be selected (from dropdown menu).
   * @example
   * selectType('Freiwillig');
   */
  selectType(type: string) {
    this.fireBrigadeType = type;
    this.formGroup.controls.voluntary.setValue(type === Constants.VOLUNTARY_STRING ? true : false);
  }

  /**
   * Sends a post request to the backend to create a new fire brigade request.
   * If the force parameter is set to False, then first a check will be done
   * to find out whether there are other fire brigades already created
   * near the given address.
   * @param force If set to False, there will be a check for nearby fire brigades (related to the given address). If set to True, the post request will be 'forced' without check.
   */
  postFireBrigade(force: boolean) {
    const address: string =
      this.formGroup.controls.street.value +
      ' ' +
      this.formGroup.controls.houseNumber.value +
      ', ' +
      this.formGroup.controls.postalCode.value +
      ' ' +
      this.formGroup.controls.place.value;
    if (!force) {
      this.http.get<any>(environment.baseurl + 'fire-brigade/address/all').subscribe({
        next: (answer) => {
          this.checkDistances(answer, address);
        },
        error: (error) => console.log('Error on get addresses', `${JSON.stringify(error, null, 3)}`),
      });
    } else {
      const dto: CreateFireBrigadeDto = {
        name: this.formGroup.controls.name.value + '',
        address: address,
        state: this.formGroup.controls.state.value + '',
        district: this.formGroup.controls.district.value + '',
        voluntary: this.formGroup.controls.voluntary.value,
        creator: this.appComponent.getUserId(),
      };
      this.http.post<any>(environment.baseurl + 'fire-brigade', dto).subscribe({
        error: (error) => console.log('Error on post fire brigade', `${JSON.stringify(error, null, 3)}`),
        complete: () => this.appComponent.routeTo('searchFireBrigade'),
      });
    }
  }

  /**
   * Gets the geocoded position of the given address and checks for each address in the answer parameter
   * whether it is in the near of the given adress.
   * @param answer Array of addresses from all created fire brigades and fire brigade requests.
   * @param address Given address from the inputs.
   */
  checkDistances(answer: any, address: string) {
    let geocoder = new google.maps.Geocoder();
    geocoder
      .geocode({
        address: address,
      })
      .then(
        (result: any) => {
          const pos1: any = {
            lat: result.results[0].geometry.location.lat(),
            lng: result.results[0].geometry.location.lng(),
          };
          let count: number = 0;
          const length: number = answer.addresses.length;
          if (length === 0) {
            this.postFireBrigade(true);
            return;
          }
          let flag: boolean = false;
          for (let address of answer.addresses) {
            geocoder
              .geocode({
                address: address,
              })
              .then(
                (result: any) => {
                  const pos2: any = {
                    lat: result.results[0].geometry.location.lat(),
                    lng: result.results[0].geometry.location.lng(),
                  };
                  if (this.calculateDistance(pos1, pos2) <= 500) {
                    flag = true;
                  }
                  count++;
                  if (count == length) {
                    flag ? (this.confirm = true) : this.postFireBrigade(true);
                  }
                },
                (error) => {}
              );
          }
        },
        (error) => {}
      );
  }

  /**
   * Computes the distance between two geocoded positions (containing latitude and longitude).
   * @param pos1 First position.
   * @param pos2 Second position.
   * @returns The distance between the given positions as number.
   */
  calculateDistance(pos1: any, pos2: any): number {
    return google.maps.geometry.spherical.computeDistanceBetween(pos1, pos2);
  }

  /**
   * Creates a string which is used to show a tooltip on the create button
   * when it is disabled. It contains all the input fields that have invalid values.
   * @returns A string listing all inputs with invalid values.
   */
  getInvalidFields(): string {
    let string: string = 'Folgende Werte sind ungültig: ';
    if (this.formGroup.controls.name.invalid) {
      string = string + 'Name, ';
    }
    if (this.formGroup.controls.voluntary.invalid) {
      string = string + 'Art, ';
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
    if (this.formGroup.controls.place.invalid) {
      string = string + 'Ort, ';
    }
    if (this.formGroup.controls.state.invalid) {
      string = string + 'Bundesland, ';
    }
    if (this.formGroup.controls.district.invalid) {
      string = string + 'Landkreis, ';
    }
    string = string.substring(0, string.length - 2);
    string = string + '.';
    return string;
  }
}
