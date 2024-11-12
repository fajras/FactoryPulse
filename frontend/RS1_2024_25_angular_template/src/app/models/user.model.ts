export interface User {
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
