export default class FireBrigadeListItem {
  id!: string;
  name!: string;
  address!: string;
  state!: string;
  district!: string;
  created!: boolean;
  voluntary!: boolean;
  creator?: string;
  deployments?: number;
  members?: number;
  confirmations?: string[];
}
