import { Injectable } from '@angular/core';
import {MyConfig} from '../../my-config';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Product, ProductGetAll} from '../../models/productDto';
import {MyPagedRequest} from '../../helper/my-paged-request';
import {buildHttpParams} from '../../helper/http-params.helper';
import {MyPagedList} from '../../helper/My-Paged-List';

export interface ProductGetAllRequest extends MyPagedRequest
{
  Status: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private baseUrl = `${MyConfig.api_address}/api/Product`;

  constructor(private http: HttpClient) { }


  createProduct(data: Product): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}`+'?AddAuth=true', data);
  }
  deleteProduct(productID:number):Observable<boolean> {
    return this.http.delete<boolean>(`${this.baseUrl}/${productID}`+'?AddAuth=true');
  }
  getProducts(request : ProductGetAllRequest):Observable<MyPagedList<Product>> {
    const params = buildHttpParams(request);
    return this.http.get<MyPagedList<Product>>(`${this.baseUrl}`+'?AddAuth=true',{params});
  }
  updateProduct(productID:number, data: Product):Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/${productID}`+'?AddAuth=true', data);
  }

  getProduct(ProductID:number):Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${ProductID}`+'?AddAuth=true');
  }

  getAllProducts():Observable<ProductGetAll[]>
  {
    return this.http.get<ProductGetAll[]>(`${this.baseUrl}/all`+'?AddAuth=true');
  }
}
