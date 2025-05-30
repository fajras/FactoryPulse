import {Injectable} from '@angular/core';
import {MyConfig} from '../../my-config';
import {HttpClient} from '@angular/common/http';
import {CookieService} from 'ngx-cookie-service';
import {Observable} from 'rxjs';
import {Order, OrderRequest} from '../../models/OrderDto';
import {MyPagedList} from '../../helper/My-Paged-List';
import {MyPagedRequest} from '../../helper/my-paged-request';
import {buildHttpParams} from '../../helper/http-params.helper';

export interface OrderGetAllRequest extends MyPagedRequest {
  Filter?: string,
  FilterText: string,
  Status: string;
}

@Injectable({
  providedIn: 'root'
})
export class OrderEndpointsService {
  private baseUrl = `${MyConfig.api_address}/api/Orders`;

  constructor(private http: HttpClient, private cookieService: CookieService) {
  }

  getOrders(request: OrderGetAllRequest): Observable<MyPagedList<Order>> {
    const params = buildHttpParams(request);
    return this.http.get<MyPagedList<Order>>(`${this.baseUrl}?AddAuth=true`, {params});
  }

  createOrder(data: OrderRequest): Observable<Order> {
    return this.http.post<Order>(`${this.baseUrl}?AddAuth=true`, data);
  }

  updateOrder(OrderID: string, data: OrderRequest): Observable<boolean> {
    return this.http.put<boolean>(`${this.baseUrl}/${OrderID}` + '?AddAuth=true', data);
  }

  deleteOrder(OrderID: string): Observable<boolean> {
    return this.http.delete<boolean>(`${this.baseUrl}/${OrderID}` + '?AddAuth=true');
  }
}
