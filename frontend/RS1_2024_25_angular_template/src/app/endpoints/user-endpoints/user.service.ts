import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {MyConfig} from '../../my-config';
import {User, UserResponse} from '../../models/user.model';
import {CreateUserDto} from '../../models/CreateUserDto';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private baseUrl = `${MyConfig.api_address}/api/User`;

  constructor(private http: HttpClient) {
  }

  getUsers(): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>(`${this.baseUrl}` + '?AddAuth=true');
  }

  getUser(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/${id}` + '?AddAuth=true');
  }

  createUser(data: CreateUserDto): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}` + '?AddAuth=true', data);
  }

  updateUser(id: number, data: User): Observable<User> {
    return this.http.put<User>(`${this.baseUrl}/${id}` + '?AddAuth=true', data);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}` + '?AddAuth=true');
  }
}
