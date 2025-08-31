import VehicleEquipment from 'src/model/vehicleEquipment';

export default class PostVehicleDto {
  name!: string;
  power!: number;
  nextService!: string;
  fireBrigadeId!: string;
  equipment!: VehicleEquipment[];
}
