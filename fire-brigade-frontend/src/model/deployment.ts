export default class Deployment {
  deploymentId!: string;
  location!: string;
  description!: string;
  date!: string;
  time!: string;
  pictures!: string[];

  // references
  storage!: string;
  involvedUsers!: string[];
}
