import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {MyConfig} from '../../my-config';
import { Cooperator } from '../../models/cooperator.model';
import {CreateCooperatorDto} from '../../models/CreateUserDto';
import {CookieService} from 'ngx-cookie-service';
@Injectable({
  providedIn: 'root'
})
export class CooperatorService {
  private baseUrl = `${MyConfig.api_address}/cooperator`;

  constructor(private http: HttpClient, private cookieService:CookieService) { }

  getCooperators(): Observable<Cooperator[]> {
    return this.http.get<Cooperator[]>(`${this.baseUrl}?AddAuth=true`);
  }

  getCooperatorById(id: number): Observable<Cooperator> {
    return this.http.get<Cooperator>(`${this.baseUrl}/${id}?AddAuth=true`);
  }

  createCooperator(data: CreateCooperatorDto): Observable<Cooperator> {
    return this.http.post<Cooperator>(`${this.baseUrl}`, data);
  }

  updateCooperator(id: number, data: Cooperator): Observable<Cooperator> {
    return this.http.put<Cooperator>(`${this.baseUrl}/${id}?AddAuth=true`, data);
  }

  deleteCooperator(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}?AddAuth=true`);
  }
}
