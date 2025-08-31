export default class FireBrigade {
  fireBrigadeId!: string;
  name!: string;
  address!: string;
  state!: string;
  district!: string;
  voluntary!: boolean;
  stationPictures!: string[];

  // references
  deploymentStorage!: string;
  chat!: string;
  blackBoard!: string;
  calendar!: string;
  members!: string[];
  vehicles!: string[];
  workTime!: string[];
}
