import { Injectable } from '@angular/core';
import {MyConfig} from '../../my-config';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';


interface FacilityCreate {
  facilityName: string;
  numberOfWorkers: number;
  numberOfOperations: number;
  locationID: number;
}
interface MachineCreate {
  machineName: string;
  machineType: string;
  facilityID: number;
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


@Injectable({
  providedIn: 'root'
})
export class FacilityEndpointService {
  private baseUrl = `${MyConfig.api_address}/facilities`;
  private machineUrl = `${MyConfig.api_address}/machines`;
  constructor(private http: HttpClient) { }

  addFacility(facility: FacilityCreate): Observable<Facility> {
    return this.http.post<Facility>(this.baseUrl, facility);
  }

  getFacilities(): Observable<Facility[]> {
    return this.http.get<Facility[]>(this.baseUrl);
  }

  updateFacility(id: number, facility: Facility): Observable<Facility> {
    return this.http.put<Facility>(`${this.baseUrl}/${id}`, facility);
  }

  deleteFacility(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }


  getMachinesByFacility(facilityID: number): Observable<Machine[]> {
    return this.http.get<Machine[]>(`${this.machineUrl}/facility/${facilityID}`);
  }

  addMachine(machine: MachineCreate): Observable<Machine> {
    return this.http.post<Machine>(this.machineUrl, machine);
  }

  deleteMachine(machineID: number): Observable<void> {
    return this.http.delete<void>(`${this.machineUrl}/${machineID}`);
  }

}
