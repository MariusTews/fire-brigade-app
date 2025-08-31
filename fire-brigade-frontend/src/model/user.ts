export default class User {
  userId!: string;
  username!: string;
  name!: string;
  address!: string;
  telephoneNumber!: string;
  rank!: string;
  position!: string;
  profilePicture!: string;
  lastLogin!: string;
  amountOfLogins!: number;

  // references
  license!: string;
  fireBrigade!: string;
  chats!: string[];
  blackBoardEntries!: string[];
  blackBoardAssignments!: string[];
  workTime!: string[];
  certifiedCourses!: string[];
}
