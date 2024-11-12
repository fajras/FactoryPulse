import { User } from './user.model';

export interface CreateCustomer {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  roleID: number;
  phoneNumber: string;
  status: boolean;
  locationID: number;
  companyName: string;
  customerIdNumber: string;
}


