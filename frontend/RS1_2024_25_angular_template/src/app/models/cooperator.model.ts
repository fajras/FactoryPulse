import { User } from './user.model';

export interface Cooperator {
  cooperatorName: string;
  cooperatorIdNumber: string;
  userID: number;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash?: string;
  role: string;
  phoneNumber: string;
  status: boolean;
  locationID: number;
}
