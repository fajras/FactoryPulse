import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {MyConfig} from '../../my-config';
import {CreateWorkerDto} from '../../models/CreateUserDto';
import {MyPagedRequest} from '../../helper/my-paged-request';
import {buildHttpParams} from '../../helper/http-params.helper';
import {MyPagedList} from '../../helper/My-Paged-List';
import {Supplier} from '../../models/supplier.model';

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
  invalid?: boolean;
}


@Injectable({
  providedIn: 'root',
})
export class WorkerService {
  private readonly apiUrl = `${MyConfig.api_address}/worker`;

  constructor(private http: HttpClient) {}


  getAllWorkers(request:MyPagedRequest){
    const params = buildHttpParams(request);
    return this.http.get<MyPagedList<Worker>>(`${this.apiUrl}?AddAuth=true`,{params});
  }

  getWorkerById(id: number): Observable<Worker> {
    return this.http.get<Worker>(`${this.apiUrl}/${id}?AddAuth=true`);
  }

  createWorker(worker: CreateWorkerDto): Observable<Worker> {
    return this.http.post<Worker>(`${this.apiUrl}`, worker);
  }

  updateWorker(id: number, worker: Worker,): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}?AddAuth=true`, worker);
  }

  deleteWorker(id: number): Observable<void> {
    console.log("Brisem worker s id: ", id);

    return this.http.delete<void>(`${this.apiUrl}/${id}?AddAuth=true`);
  }
}
