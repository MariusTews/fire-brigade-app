export default class VehicleEquipment {
  equipmentId?: string;
  name!: string;
  amount!: number;

  // references
  vehicle?: string;
}
