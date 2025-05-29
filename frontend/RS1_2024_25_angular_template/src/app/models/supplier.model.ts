export interface Supplier {
  id: number;
  supplierName: string;
  supplierIdNumber: string;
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

export interface SupplierName {
  supplierID: number;
  supplierName: string;
}
