import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import FireBrigade from "./fireBrigade.entity";

@Entity()
export default class FireBrigadePicture {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('longblob')
    picture: Buffer;


    // references

    @ManyToOne(() => FireBrigade, (fireBrigade) => fireBrigade.stationPictures, { cascade: true })
    fireBrigade: FireBrigade;
}