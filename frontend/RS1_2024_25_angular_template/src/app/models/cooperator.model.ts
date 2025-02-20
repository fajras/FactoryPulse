export interface Cooperator {
  id:number;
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
// export interface Cooperator {
//   id:number;
//   cooperatorName: string;
//   cooperatorIdNumber: number;
//   firstName: string;
//   lastName: string;
//   email: string;
//   phoneNumber: string;
// }
