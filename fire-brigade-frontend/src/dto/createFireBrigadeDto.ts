export default class CreateFireBrigadeDto {
  name!: string;
  address!: string;
  state!: string;
  district!: string;
  voluntary!: boolean;
  creator!: string; // = userId
}
