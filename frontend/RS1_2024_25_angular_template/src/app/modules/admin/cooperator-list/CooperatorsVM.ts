export interface Cooperator {
  id:number;
  cooperatorName: string;
 cooperatorIdNumber: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
}

export class EditCooperatorVM {
  cooperatorName: string = '';
  cooperatorIdNumber: number = 0;
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  phoneNumber: string = '';
}
