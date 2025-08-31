import FireBrigade from "src/fire-brigade/fireBrigade.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export default class VehiclePicture {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('longblob')
    picture: Buffer;


    // references

    @ManyToOne(() => FireBrigade, (fireBrigade) => fireBrigade.vehiclePictures, { cascade: true })
    fireBrigade: FireBrigade;
}