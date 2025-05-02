import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MyConfig } from '../../my-config';
import { Customer } from '../../models/customer.model';
import { CreateCustomerDto } from '../../models/CreateUserDto';
import { EditCustomerDto } from '../../models/edit-customer.dto';
import { MyPagedRequest } from '../../helper/my-paged-request';
import { buildHttpParams } from '../../helper/http-params.helper';
import { MyPagedList } from '../../helper/My-Paged-List';
import { Cooperator } from '../../models/cooperator.model';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private baseUrl = `${MyConfig.api_address}/customer`;

  constructor(private http: HttpClient) {}

  getCustomers(request: MyPagedRequest) {
    const params = buildHttpParams(request);
    return this.http.get<MyPagedList<Customer>>(
      `${this.baseUrl}?AddAuth=true`,
      { params }
    );
  }
  getCustomerById(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.baseUrl}/${id}?AddAuth=true`);
  }

  createCustomer(data: CreateCustomerDto): Observable<Customer> {
    return this.http.post<Customer>(`${this.baseUrl}`, data);
  }

  updateCustomer(id: number, data: Customer): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/${id}?AddAuth=true`, data);
  }

  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}?AddAuth=true`);
  }
  getCustomerCount() {
    return this.http.get<number>(`${this.baseUrl}/count?AddAuth=true`);
  }
}
