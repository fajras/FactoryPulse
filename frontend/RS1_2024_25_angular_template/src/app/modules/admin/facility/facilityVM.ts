export interface Facility {
  facilityID: number;
  facilityName: string;
  numberOfWorkers: number;
  locationID: number;
  numberOfOperations: number;
  machines?: Machine[];
  showMachines?: boolean;
  showAddMachineForm?: boolean;
}
export interface Location {
  locationID: number;
  country: string;
  city: string;
}
export interface Machine {
  machineID: number;
  machineName: string;
  machineType: string;
}
