export interface Supplier {
  id:number;
  supplierName: string;
  supplierIdNumber: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
}

export class EditSupplierVM {
  supplierName: string = '';
  supplierIdNumber: number = 0;
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  phoneNumber: string = '';
}
