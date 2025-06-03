import {Injectable} from '@angular/core';
import {MyConfig} from '../../my-config';
import {HttpClient} from '@angular/common/http';
import {CookieService} from 'ngx-cookie-service';
import {Observable} from 'rxjs';
import {OrderDetails, OrderDetailsRequest} from '../../models/OrderDetailsDto';

@Injectable({
  providedIn: 'root'
})
export class OrderDetailsEndpointsService {
  private baseUrl = `${MyConfig.api_address}/api/OrderDetails`;

  constructor(private http: HttpClient, private cookieService: CookieService) {
  }

  getOrderDetails(OrderID: string): Observable<OrderDetails[]> {
    return this.http.get<OrderDetails[]>(`${this.baseUrl}/${OrderID}` + '?AddAuth=true')
  }

  deleteOrderDetails(OrderID: string, ProductID: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.baseUrl}/${OrderID}/${ProductID}` + '?AddAuth=true');
  }

  updateOrderDetails(OrderID: string, ProductID: string, request: OrderDetailsRequest): Observable<boolean> {
    return this.http.put<boolean>(`${this.baseUrl}/${OrderID}/${ProductID}` + '?AddAuth=true', request);
  }

  createOrderDetails(request: OrderDetailsRequest): Observable<boolean> {
    return this.http.post<boolean>(`${this.baseUrl}` + '?AddAuth=true', request);
  }
}
