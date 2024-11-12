import { User } from './user.model';

export interface Cooperator extends User {
  cooperatorName: string;
  cooperatorIdNumber: string;

}
