import { Injectable } from '@angular/core';
import { MyConfig } from '../../my-config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MyPagedRequest } from '../../helper/my-paged-request';
import { buildHttpParams } from '../../helper/http-params.helper';
import { MyPagedList } from '../../helper/My-Paged-List';
import { Customer } from '../../models/customer.model';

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
  status: boolean;
  facilityID: number;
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
  invalid?: boolean;
}

export interface FacilityMachineStat {
  facilityID: number;
  facilityName: string;
  machineCount: number;
}

@Injectable({
  providedIn: 'root',
})
export class FacilityEndpointService {
  private baseUrl = `${MyConfig.api_address}/facilities`;
  private machineUrl = `${MyConfig.api_address}/machines`;
  constructor(private http: HttpClient) {}

  addFacility(facility: FacilityCreate): Observable<Facility> {
    return this.http.post<Facility>(`${this.baseUrl}?AddAuth=true`, facility);
  }

  getFacilities(request: MyPagedRequest) {
    const params = buildHttpParams(request);
    return this.http.get<MyPagedList<Facility>>(
      `${this.baseUrl}?AddAuth=true`,
      { params }
    );
  }
  updateFacility(id: number, facility: Facility): Observable<Facility> {
    return this.http.put<Facility>(
      `${this.baseUrl}/${id}?AddAuth=true`,
      facility
    );
  }

  deleteFacility(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}?AddAuth=true`);
  }

  getMachinesByFacility(facilityID: number): Observable<Machine[]> {
    return this.http.get<Machine[]>(
      `${this.machineUrl}/facility/${facilityID}?AddAuth=true`
    );
  }

  addMachine(machine: MachineCreate): Observable<Machine> {
    return this.http.post<Machine>(`${this.machineUrl}?AddAuth=true`, machine);
  }

  deleteMachine(machineID: number): Observable<void> {
    return this.http.delete<void>(
      `${this.machineUrl}/${machineID}?AddAuth=true`
    );
  }

  getMachineCountsPerFacility(): Observable<FacilityMachineStat[]> {
    return this.http.get<FacilityMachineStat[]>(
      `${this.machineUrl}/machine-count-by-facility?AddAuth=true`
    );
  }
}
