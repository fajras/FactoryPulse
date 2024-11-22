import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {MyConfig} from '../../my-config';
import {Observable} from 'rxjs';
import {User} from '../../models/user.model';
import {CreateUserDto} from '../../models/CreateUserDto';
import {LocationModel} from '../../models/location.model';
import {LocationDto} from '../../models/LocationDto';

import {LocationDto} from '../../models/LocationDto.model';


@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private baseUrl = `${MyConfig.api_address}/api/Location`;

  constructor(private http: HttpClient) { }

  getLocations(): Observable<LocationDto[]> {
    return this.http.get<LocationDto[]>(`${this.baseUrl}`);
  }

  getLocation(id: number): Observable<LocationDto> {
    return this.http.get<LocationDto>(`${this.baseUrl}/${id}`);
  }

  createLocation(data: LocationDto): Observable<LocationDto> {
    return this.http.post<LocationDto>(`${this.baseUrl}`, data);
  }

  updateLocation(id: number, data: LocationDto): Observable<LocationDto> {
    return this.http.put<LocationDto>(`${this.baseUrl}/${id}`, data);
  }

  deleteLocatoin(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
