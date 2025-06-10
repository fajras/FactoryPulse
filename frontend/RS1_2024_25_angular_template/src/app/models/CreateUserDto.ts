export interface CreateUserDto {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  roleID: number;
  phoneNumber: string;
  status: boolean;
  locationID: number;
}

export interface CreateCustomerDto extends CreateUserDto {
  companyName: string;
  customerIdNumber: string;
}

export interface CreateCooperatorDto extends CreateUserDto {
  cooperatorName: string;
  cooperatorIdNumber: string;
}


export interface CreateSupplierDto extends CreateUserDto {
  supplierName: string;
  supplierIdNumber: string;
}

export interface CreateWorkerDto {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  roleID: number;
  phoneNumber: string;
  status: boolean;
  locationID: number;
  position: string;
}
