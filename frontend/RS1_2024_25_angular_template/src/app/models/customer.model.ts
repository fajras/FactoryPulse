import { User } from './user.model';

export interface Customer extends User {
  companyName: string;
  customerIdNumber: string;
}
