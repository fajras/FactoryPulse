import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MyConfig } from '../../my-config';
import { Supplier, SupplierName } from '../../models/supplier.model';
import { CreateSupplierDto } from '../../models/CreateUserDto';
import { MyPagedRequest } from '../../helper/my-paged-request';
import { buildHttpParams } from '../../helper/http-params.helper';
import { MyPagedList } from '../../helper/My-Paged-List';

@Injectable({
  providedIn: 'root',
})
export class SupplierService {
  private baseUrl = `${MyConfig.api_address}/supplier`;
  constructor(private http: HttpClient) {}

  getSuppliers(request: MyPagedRequest) {
    const params = buildHttpParams(request);
    return this.http.get<MyPagedList<Supplier>>(
      `${this.baseUrl}?AddAuth=true`,
      { params }
    );
  }
  getSupplierName(): Observable<SupplierName[]> {
    return this.http.get<SupplierName[]>(`${this.baseUrl}/name?AddAuth=true`);
  }

  getSupplierById(id: number): Observable<Supplier> {
    return this.http.get<Supplier>(`${this.baseUrl}/${id}?AddAuth=true`);
  }

  createSupplier(data: CreateSupplierDto): Observable<Supplier> {
    return this.http.post<Supplier>(`${this.baseUrl}`, data);
  }

  updateSupplier(id: number, data: Supplier): Observable<Supplier> {
    return this.http.put<Supplier>(`${this.baseUrl}/${id}?AddAuth=true`, data);
  }

  deleteSupplier(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}?AddAuth=true`);
  }

  getSupplierCount() {
    return this.http.get<number>(`${this.baseUrl}/count?AddAuth=true`);
  }

  getMySupplierInfo(): Observable<SupplierName> {
    return this.http.get<SupplierName>(`${this.baseUrl}/me?AddAuth=true`);
  }
}
