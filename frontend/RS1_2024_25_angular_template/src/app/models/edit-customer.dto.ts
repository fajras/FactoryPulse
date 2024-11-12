import { User } from './user.model';


export interface EditCustomerDto {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  status: boolean;
  companyName: string;
  customerIdNumber: string;
}
