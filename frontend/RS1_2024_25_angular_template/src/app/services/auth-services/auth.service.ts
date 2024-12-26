import { Injectable } from '@angular/core';
import {LoginRequest} from '../../models/login-request.model';
import {LoginResponse} from '../../models/login-response';
import {BehaviorSubject, Observable} from 'rxjs';
import {CookieService} from 'ngx-cookie-service';
import {User} from '../../models/user.model';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';
import {MyConfig} from '../../my-config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  $user = new BehaviorSubject<User | undefined>(undefined);


  constructor(private http: HttpClient, private cookieService: CookieService) {
  }

  login(request: LoginRequest): Observable<LoginResponse> {

    return this.http.post<LoginResponse>(`${MyConfig.api_address}/api/auth/login`, {
      email: request.email,
      password: request.password,
    });
  }

  setUser(user: User): void {
    this.$user.next(user);

    localStorage.setItem('user-email', user.email);
    localStorage.setItem('user-role', user.role);
    localStorage.setItem('user-id',user.id);
    localStorage.setItem('user-name', user.userName);
  }

  user(): Observable<User | undefined> {
    return this.$user.asObservable();
  }

  logout(): void {
    localStorage.clear();
    this.cookieService.deleteAll('Authorization', '/');
    this.$user.next(undefined);
  }

  getuser(): User | undefined {
    const email = localStorage.getItem('user-email');
    const role = localStorage.getItem('user-role');
    const id=localStorage.getItem('user-id');
    const username=localStorage.getItem('user-name');

    if (email && role && id && username) {
      const user: User = {
        email: email,
        role: role,
        id:id,
        userName:username
      };
      return user;
    }

    return undefined;
  }
}
