import { User } from './user.model';

export interface Supplier extends User {
  supplierName: string;
  supplierIdNumber: string;

}
