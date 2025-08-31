import User from './user';

export default class BlackBoardEntry {
  entryId!: string;
  title!: string;
  finished!: boolean;
  showInDistrict!: boolean;

  // references
  board!: string;
  creator!: string;
  assignedTo!: User;
}
