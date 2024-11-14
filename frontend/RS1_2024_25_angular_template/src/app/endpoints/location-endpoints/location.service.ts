import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {MyConfig} from '../../my-config';
import {Observable} from 'rxjs';
import {User} from '../../models/user.model';
import {CreateUserDto} from '../../models/CreateUserDto';
import {LocationModel} from '../../models/location.model';
import {LocationDto} from '../../models/LocationDto';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private baseUrl = `${MyConfig.api_address}/api/Location`;

  constructor(private http: HttpClient) { }

  getLocations(): Observable<LocationModel[]> {
    return this.http.get<LocationModel[]>(`${this.baseUrl}`);
  }

  getLocation(id: number): Observable<LocationModel> {
    return this.http.get<LocationModel>(`${this.baseUrl}/${id}`);
  }

  createLocation(data: LocationDto): Observable<LocationDto> {
    return this.http.post<LocationDto>(`${this.baseUrl}`, data);
  }

  updateLocation(id: number, data: LocationModel): Observable<LocationModel> {
    return this.http.put<LocationModel>(`${this.baseUrl}/${id}`, data);
  }

  deleteLocatoin(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
