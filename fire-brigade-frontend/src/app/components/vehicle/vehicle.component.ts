import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AppComponent } from 'src/app/app.component';
import EditEquipmentDto from 'src/dto/editEquipmentDto';
import EditVehicleDto from 'src/dto/editVehicleDto';
import PostEquipmentDto from 'src/dto/postEquipmentDto';
import PostVehicleDto from 'src/dto/postVehicleDto';
import { environment } from 'src/environments/environment';
import Vehicle from 'src/model/vehicle';
import VehicleEquipment from 'src/model/vehicleEquipment';
import Constants from 'src/util/constants';

/**
 * @author Marius Tews
 * This component provides the functionality to list up the vehicles of a fire brigade and their equipment.
 * It is also possible to add/edit vehicles/vehicle equipment.
 */

@Component({
  selector: 'app-vehicle',
  templateUrl: './vehicle.component.html',
  styleUrls: ['./vehicle.component.css'],
})
/**
 * @module components/vehicle/VehicleComponent
 */
export class VehicleComponent implements OnInit {
  listEntries: Vehicle[] = [];
  vehicles: Vehicle[] = []; // needed for the edit vehicle dropdown (in listEntries might be empty dummy vehicles to fill the table)
  displayedVehicleColumns = ['name', 'power', 'nextService', 'equipment'];
  listSize: number = 1;
  equipment: VehicleEquipment[] = [];
  showButtons: boolean = true;
  showEquipmentButtons: boolean = true;
  addVehicle: boolean = false;
  addEquipment: boolean = false;
  editVehicle: boolean = false;
  editEquipment: boolean = false;
  showEquipment: boolean = false;
  selectedVehicleName: string = Constants.SELECT_VEHICLE_STRING;
  selectedEquipmentName: string = Constants.SELECT_EQUIPMENT_STRING;
  selectedVehicleId: string = '';
  selectedEquipmentId: string = '';

  // used for the add vehicle part
  formGroup1 = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z0-9 äöüÄÖÜß-]*'),
    ]),
    power: new FormControl('', [Validators.required, Validators.maxLength(16), Validators.pattern('[0-9]*')]),
    nextService: new FormControl('', [Validators.required]),
  });

  // used for the edit vehicle part
  formGroup2 = new FormGroup({
    name: new FormControl({ value: '', disabled: true }, [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z0-9 äöüÄÖÜß-]*'),
    ]),
    power: new FormControl({ value: '', disabled: true }, [
      Validators.required,
      Validators.maxLength(16),
      Validators.pattern('[0-9]*'),
    ]),
    nextService: new FormControl({ value: '', disabled: true }, [Validators.required]),
    vehicleSelected: new FormControl('', [Validators.required]),
  });

  // used for the add equipment part
  formGroup3 = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z0-9 äöüÄÖÜß-]*'),
    ]),
    amount: new FormControl('', [Validators.required, Validators.maxLength(16), Validators.pattern('[0-9]*')]),
  });

  // used for the edit equipment part
  formGroup4 = new FormGroup({
    name: new FormControl({ value: '', disabled: true }, [
      Validators.required,
      Validators.maxLength(32),
      Validators.pattern('[A-Za-z0-9 äöüÄÖÜß-]*'),
    ]),
    amount: new FormControl({ value: '', disabled: true }, [
      Validators.required,
      Validators.maxLength(16),
      Validators.pattern('[0-9]*'),
    ]),
    equipmentSelected: new FormControl('', [Validators.required]),
  });

  /**
   * @param appComponent Instance of the AppComponent to get access to global functions.
   * @param http Http client used to send requests to the backend.
   */
  constructor(private appComponent: AppComponent, private http: HttpClient) {}

  /**
   * Starting point of the component. Ensures that the user is logged in
   * and member of a fire brigade. Initializes the vehicle list and the
   * screen orientation listener.
   * @returns If the user is not member of a fire brigade or not even logged in, the method will directly return.
   */
  ngOnInit() {
    if (!this.appComponent.authorize()) {
      return;
    }
    if (!this.appComponent.checkFireBrigadeMembership()) {
      return;
    }

    // add a dummy item to be able to get the list item height in computeListSize()
    this.listEntries = [new Vehicle()];

    this.resize();
    screen.orientation.addEventListener('change', (event) => {
      setTimeout(() => {
        this.resize();
        this.updateList(this.vehicles);
      });
    });

    this.getVehicles();
    this.formGroup1.controls.nextService.setValue(this.appComponent.getCurrentDate());
  }

  /**
   * Removes the 'power' and 'nextService' columns for small
   * screen widths. Adds them back in for larger screen widths.
   */
  resize() {
    if (window.innerWidth <= 500) {
      this.displayedVehicleColumns = ['name', 'equipment'];
    } else {
      this.displayedVehicleColumns = ['name', 'power', 'nextService', 'equipment'];
    }
  }

  /**
   * Gets all vehicles of the fire brigade from the backend.
   */
  getVehicles() {
    this.http.get<Vehicle[]>(environment.baseurl + 'vehicles/' + this.appComponent.getFireBrigadeId()).subscribe({
      next: (answer) => this.updateList(answer),
      error: (error) => console.log('Error in get vehicles', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * Fills the vehicle list with the vehicles given in the answer parameter.
   * Ensures that all space reserved for the list is used by adding empty
   * dummy items.
   * @param answer List of vehicles to be displayed.
   */
  updateList(answer: Vehicle[]) {
    this.vehicles = [];
    // do not assign answer to vehicles here, as it creates a reference (the empty items which will be pushed to listEntries will be in vehicles too then)
    // therefore use the for loop here
    for (let vehicle of answer) {
      this.vehicles.push(vehicle);
      if (this.selectedVehicleId === vehicle.vehicleId) {
        this.selectedVehicleName = vehicle.name;
        this.equipment = vehicle.equipment;
      }
    }
    this.listEntries = answer;
    this.computeListSize();
    const size: number = this.listEntries.length;
    if (size < this.listSize) {
      for (let i = 0; i < this.listSize - size; i++) {
        this.listEntries.push(new Vehicle());
      }
    }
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
   * Sends a post request to the backend to create a new vehicle
   * with the data given in the inputs.
   */
  postVehicle() {
    const postVehicleDto: PostVehicleDto = {
      name: this.formGroup1.controls.name.value!,
      power: parseInt(this.formGroup1.controls.power.value!),
      nextService: this.formGroup1.controls.nextService.value!,
      fireBrigadeId: this.appComponent.getFireBrigadeId(),
      equipment: [],
    };
    this.http.post(environment.baseurl + 'vehicles', postVehicleDto).subscribe({
      complete: () => {
        this.addVehicle = false;
        this.showButtons = true;
        this.getVehicles();
      },
      error: (error) => console.log('Error in post vehicle', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * Selects a vehicle in the dropdown for the edit vehicle functionality.
   * @param vehicle Vehicle to be selected.
   */
  selectVehicle(vehicle: Vehicle) {
    this.selectedVehicleName = vehicle.name;
    this.selectedVehicleId = vehicle.vehicleId;
    this.formGroup2.controls.name.setValue(vehicle.name);
    this.formGroup2.controls.name.enable();
    this.formGroup2.controls.power.setValue('' + vehicle.power);
    this.formGroup2.controls.power.enable();
    this.formGroup2.controls.nextService.setValue(vehicle.nextService);
    this.formGroup2.controls.nextService.enable();

    // workaround for the problem that formgroup2 is valid as long as all attributes are disabled
    this.formGroup2.controls.vehicleSelected.setValue(' ');
  }

  /**
   * Unselects a vehicle in the edit vehicle part, mainly to ensure
   * that old data is not left in the inputs when successfully editing
   * vehicle data.
   */
  unselectVehicle() {
    this.selectedVehicleName = Constants.SELECT_VEHICLE_STRING;
    this.selectedVehicleId = '';
    this.formGroup2.controls.name.setValue('');
    this.formGroup2.controls.name.disable();
    this.formGroup2.controls.power.setValue('');
    this.formGroup2.controls.power.disable();
    this.formGroup2.controls.nextService.setValue('');
    this.formGroup2.controls.nextService.disable();
    this.formGroup2.controls.vehicleSelected.setValue('');
  }

  /**
   * Sends a post request to the backend to edit vehicle data using
   * the data given in the inputs.
   */
  postEditVehicle() {
    const editVehicleDto: EditVehicleDto = {
      name: this.formGroup2.controls.name.value!,
      power: parseInt(this.formGroup2.controls.power.value!),
      nextService: this.formGroup2.controls.nextService.value!,
    };
    this.http.post(environment.baseurl + 'vehicles/' + this.selectedVehicleId + '/edit', editVehicleDto).subscribe({
      complete: () => {
        this.editVehicle = false;
        this.showButtons = true;
        this.getVehicles();
        this.unselectVehicle();
      },
      error: (error) => console.log('Error in post edit vehicle', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * Called when the equipment of a vehicle should be shown.
   * Selects the equipment and updates the view.
   * @param vehicle Vehicle from which the equipment should be shown.
   */
  getEquipment(vehicle: Vehicle) {
    this.showButtons = false;
    this.addVehicle = false;
    this.editVehicle = false;
    this.showEquipment = true;
    this.selectedVehicleName = vehicle.name;
    this.selectedVehicleId = vehicle.vehicleId;
    this.equipment = vehicle.equipment;
  }

  /**
   * Closes the equipment part if it was opened before.
   * Resets the view to default (two buttons to add/edit vehicles).
   */
  closeEquipment() {
    this.selectedVehicleName = Constants.SELECT_VEHICLE_STRING;
    this.selectedVehicleId = '';
    this.showEquipment = false;
    this.showButtons = true;
  }

  /**
   * Gets a string containing all the equipment of the currently selected vehicle/equipment.
   * @returns A string containing all equipment with their name and amount of the selected vehicle/equipment.
   */
  getEquipmentList(): string {
    let list: string = '';
    for (let equipment of this.equipment) {
      list = list.concat(equipment.name + '(' + equipment.amount + '), ');
    }
    list = list.substring(0, list.length - 2);
    return list;
  }

  /**
   * Sends a post request to the backend to add equipment to the selected vehicle
   * using the data from the inputs.
   */
  postEquipment() {
    const postEquipmentDto: PostEquipmentDto = {
      name: this.formGroup3.controls.name.value!,
      amount: parseInt(this.formGroup3.controls.amount.value!),
    };
    this.http
      .post(environment.baseurl + 'vehicles/' + this.selectedVehicleId + '/equipment', postEquipmentDto)
      .subscribe({
        complete: () => {
          this.addEquipment = false;
          this.showEquipmentButtons = true;
          this.getVehicles();
        },
        error: (error) => console.log('Error in post equipment', `${JSON.stringify(error, null, 3)}`),
      });
  }

  /**
   * Selects equipment in the dropdown for the edit equipment functionality.
   * @param equipment Equipment to be selected.
   */
  selectEquipment(equipment: VehicleEquipment) {
    this.selectedEquipmentName = equipment.name;
    this.selectedEquipmentId = equipment.equipmentId!;
    this.formGroup4.controls.name.setValue(equipment.name);
    this.formGroup4.controls.name.enable();
    this.formGroup4.controls.amount.setValue('' + equipment.amount);
    this.formGroup4.controls.amount.enable();

    // workaround for the problem that formgroup4 is valid as long as all attributes are disabled
    this.formGroup4.controls.equipmentSelected.setValue(' ');
  }

  /**
   * Unselects equipment, mainly to ensure that old data is not left
   * in the inputs when successfully editing equipment data.
   */
  unselectEquipment() {
    this.selectedEquipmentName = Constants.SELECT_EQUIPMENT_STRING;
    this.selectedEquipmentId = '';
    this.formGroup4.controls.name.setValue('');
    this.formGroup4.controls.name.disable();
    this.formGroup4.controls.amount.setValue('');
    this.formGroup4.controls.amount.disable();
    this.formGroup4.controls.equipmentSelected.setValue('');
  }

  /**
   * Sends a post request to the backend to edit equipment
   * using the data given in the inputs.
   */
  postEditEquipment() {
    const editEquipmentDto: EditEquipmentDto = {
      name: this.formGroup4.controls.name.value!,
      amount: parseInt(this.formGroup4.controls.amount.value!),
    };
    this.http.post(environment.baseurl + 'vehicles/equipment/' + this.selectedEquipmentId, editEquipmentDto).subscribe({
      complete: () => {
        this.editEquipment = false;
        this.showEquipmentButtons = true;
        this.getVehicles();
        this.unselectEquipment();
      },
      error: (error) => console.log('Error in post edit equipment', `${JSON.stringify(error, null, 3)}`),
    });
  }

  /**
   * Transforms a power value from PS to KW.
   * @param power Power value in PS.
   * @returns The amount of KW corresponding to the given power in PS.
   * @example
   * getPowerInKW(80);
   */
  getPowerInKW(power: number): number {
    return Math.floor(0.74 * power);
  }

  /**
   * Transforms a date string as it is stored in the backend to a normal readible layout.
   * @param date Date string in the YYYY-MM-DD format.
   * @returns Date string in the 'DD.MM.YYYY' format.
   * @example
   * getDateString('2023-12-08');
   */
  getDateString(date: string) {
    return date.split('-')[2] + '.' + date.split('-')[1] + '.' + date.split('-')[0];
  }

  /**
   * Creates a string which is used to show a tooltip on the add/edit buttons
   * when they are disabled. It contains all the input fields that have invalid values.
   * @returns A string listing all inputs with invalid values.
   */
  getInvalidFields(formGroup: FormGroup): string {
    let string: string = 'Folgende Werte sind ungültig: ';
    if (formGroup === this.formGroup1 || formGroup === this.formGroup2) {
      if (formGroup.get('name')?.invalid) {
        string = string + 'Name, ';
      }
      if (formGroup.get('power')?.invalid) {
        string = string + 'Leistung, ';
      }
      if (formGroup.get('nextService')?.invalid) {
        string = string + 'Nächste Wartung, ';
      }
      string = string.substring(0, string.length - 2);
      string = string + '.';
      if (string === 'Folgende Werte sind ungültig.') {
        string = 'Bitte ein Fahrzeug auswählen.';
      }
    } else {
      if (formGroup.get('name')?.invalid) {
        string = string + 'Name, ';
      }
      if (formGroup.get('amount')?.invalid) {
        string = string + 'Anzahl, ';
      }
      string = string.substring(0, string.length - 2);
      string = string + '.';
      if (string === 'Folgende Werte sind ungültig.') {
        string = 'Bitte eine Beladung auswählen.';
      }
    }
    return string;
  }
}
