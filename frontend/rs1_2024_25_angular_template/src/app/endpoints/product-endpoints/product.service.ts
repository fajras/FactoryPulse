import { Injectable } from '@angular/core';
import {MyConfig} from '../../my-config';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Product} from '../../models/productDto';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private baseUrl = `${MyConfig.api_address}/api/Product`;

  constructor(private http: HttpClient) { }


  createDocument(data: Product): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}`, data);
  }

}
