import VehicleEquipment from './vehicleEquipment';

export default class Vehicle {
  vehicleId!: string;
  name!: string;
  power!: number;
  nextService!: string;

  // references
  fireBrigade!: string;
  equipment!: VehicleEquipment[];
}
