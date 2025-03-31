import {Injectable} from '@angular/core';
import {MyConfig} from '../my-config';
import {HttpClient} from '@angular/common/http';
import {CookieService} from 'ngx-cookie-service';
import {Observable} from 'rxjs';
import {Order} from '../models/OrderDto';

@Injectable({
  providedIn: 'root'
})
export class OrderEndpointsService {
  private baseUrl = `${MyConfig.api_address}/api/Orders`;

  constructor(private http: HttpClient, private cookieService: CookieService) {
  }

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}?AddAuth=true`);
  }

  createOrder(data: Order): Observable<Order> {
    return this.http.post<Order>(`${this.baseUrl}?AddAuth=true`, data);
  }
}
