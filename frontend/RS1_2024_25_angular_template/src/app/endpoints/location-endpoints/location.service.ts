import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {MyConfig} from '../../my-config';
import {Observable} from 'rxjs';
import {LocationDto} from '../../models/LocationDto';


@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private baseUrl = `${MyConfig.api_address}/api/Location`;

  constructor(private http: HttpClient) {
  }

  getLocations(): Observable<LocationDto[]> {
    return this.http.get<LocationDto[]>(`${this.baseUrl}` + '?AddAuth=true');
  }

  getLocation(id: number): Observable<LocationDto> {
    return this.http.get<LocationDto>(`${this.baseUrl}/${id}` + '?AddAuth=true');
  }

  createLocation(data: LocationDto): Observable<LocationDto> {
    return this.http.post<LocationDto>(`${this.baseUrl}` + '?AddAuth=true', data);
  }

  updateLocation(id: number, data: LocationDto): Observable<LocationDto> {
    return this.http.put<LocationDto>(`${this.baseUrl}/${id}` + '?AddAuth=true', data);
  }

  deleteLocatoin(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}` + '?AddAuth=true');
  }
}
