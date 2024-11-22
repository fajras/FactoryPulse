import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {MyConfig} from '../../my-config';

export interface Worker {
  workerID: number;
  userID: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  status: boolean;
  locationID: number;
  position: string;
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

@Injectable({
  providedIn: 'root',
})
export class WorkerService {
  private readonly apiUrl = `${MyConfig.api_address}/api/supplier`;

  constructor(private http: HttpClient) {}

  getAllWorkers(tenantId: string): Observable<Worker[]> {
    return this.http.get<Worker[]>(`${this.apiUrl}?tenantId=${tenantId}`);
  }

  getWorkerById(id: number, tenantId: string): Observable<Worker> {
    return this.http.get<Worker>(`${this.apiUrl}/${id}?tenantId=${tenantId}`);
  }

  createWorker(worker: CreateWorkerDto, tenantId: string): Observable<Worker> {
    return this.http.post<Worker>(`${this.apiUrl}?tenantId=${tenantId}`, worker);
  }

  updateWorker(
    id: number,
    worker: CreateWorkerDto,
    tenantId: string
  ): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}?tenantId=${tenantId}`, worker);
  }

  deleteWorker(id: number, tenantId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}?tenantId=${tenantId}`);
  }
}
