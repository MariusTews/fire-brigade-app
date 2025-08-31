import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import Vehicle from './vehicle.entity';

@Entity()
export default class VehicleEquipment {
  @PrimaryGeneratedColumn('uuid')
  equipmentId: string;

  @Column()
  name: string;

  @Column()
  amount: number;

  // references

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.equipment)
  vehicle: Vehicle;
}
