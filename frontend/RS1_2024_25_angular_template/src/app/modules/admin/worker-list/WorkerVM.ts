export interface Worker {
  id:number;
  position: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
}

export class EditWorkerVM {
  position: string = '';
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  phoneNumber: string = '';
}
