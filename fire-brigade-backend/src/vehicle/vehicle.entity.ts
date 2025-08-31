import FireBrigade from 'src/fire-brigade/fireBrigade.entity';
import VehicleEquipment from 'src/vehicle/vehicleEquipment.entity';
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export default class Vehicle {
  @PrimaryGeneratedColumn('uuid')
  vehicleId: string;

  @Column()
  name: string;

  @Column()
  power: number;

  @Column()
  nextService: string;

  // references

  @ManyToOne(() => FireBrigade, (fireBrigade) => fireBrigade.vehicles)
  fireBrigade: FireBrigade;

  @OneToMany(() => VehicleEquipment, (vehicleEquipment) => vehicleEquipment.vehicle, { cascade: true })
  equipment: VehicleEquipment[];
}
