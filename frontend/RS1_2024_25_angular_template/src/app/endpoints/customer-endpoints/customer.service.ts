import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MyConfig } from '../../my-config';
import { Customer } from '../../models/customer.model';
import { CreateCustomerDto } from '../../models/CreateUserDto';
import { EditCustomerDto } from '../../models/edit-customer.dto';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private baseUrl = `${MyConfig.api_address}/customer`;

  constructor(private http: HttpClient) {}

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.baseUrl}?AddAuth=true`);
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
}
