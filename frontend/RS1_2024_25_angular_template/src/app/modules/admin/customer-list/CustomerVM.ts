export interface Customer {
  id:number;
  companyName: string;
  customerIdNumber: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
}

export class EditCustomerVM {
  companyName: string = '';
  customerIdNumber: number = 0;
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  phoneNumber: string = '';
}
