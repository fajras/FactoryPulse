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
  private readonly apiUrl = `${MyConfig.api_address}/worker`;

  constructor(private http: HttpClient) {}

  getAllWorkers(): Observable<Worker[]> {
    return this.http.get<Worker[]>(`${this.apiUrl}`);
  }

  getWorkerById(id: number): Observable<Worker> {
    return this.http.get<Worker>(`${this.apiUrl}/${id}`);
  }

  createWorker(worker: CreateWorkerDto): Observable<Worker> {
    return this.http.post<Worker>(`${this.apiUrl}`, worker);
  }

  updateWorker(
    id: number,
    worker: CreateWorkerDto,
  ): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, worker);
  }

  deleteWorker(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
