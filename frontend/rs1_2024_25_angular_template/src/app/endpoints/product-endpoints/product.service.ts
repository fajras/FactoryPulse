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


  createProduct(data: Product): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}`, data);
  }
  deleteProduct(productID:number):Observable<Product> {
    return this.http.delete<Product>(`${this.baseUrl}/${productID}`);
  }
  getProducts():Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}`);
  }
  updateProduct(productID:number, data: Product):Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/${productID}`, data);
  }

}
