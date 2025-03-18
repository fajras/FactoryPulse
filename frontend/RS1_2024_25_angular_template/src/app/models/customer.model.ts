export interface Customer  {
  id:number;
  companyName: string;
  customerIdNumber: string;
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

