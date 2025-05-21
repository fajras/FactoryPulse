import {Injectable} from '@angular/core';
import {MyConfig} from '../../my-config';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {DocumentDto} from '../../models/documentDto';
import {MyPagedRequest} from '../../helper/my-paged-request';
import {buildHttpParams} from '../../helper/http-params.helper';
import {MyPagedList} from '../../helper/My-Paged-List';

export interface DocumentGetAllRequest extends MyPagedRequest {
  Role: string
}

@Injectable({
  providedIn: 'root'
})
export class DocumentService {

  private baseUrl = `${MyConfig.api_address}/api/Document`;

  constructor(private http: HttpClient) {
  }

  getDocuments(request: DocumentGetAllRequest): Observable<MyPagedList<DocumentDto>> {
    const params = buildHttpParams(request);
    return this.http.get<MyPagedList<DocumentDto>>(`${this.baseUrl}` + '?AddAuth=true', {params});
  }

  getDocument(id: number): Observable<DocumentDto> {
    return this.http.get<DocumentDto>(`${this.baseUrl}/${id}` + '?AddAuth=true');
  }

  createDocument(data: DocumentDto): Observable<DocumentDto> {
    return this.http.post<DocumentDto>(`${this.baseUrl}` + '?AddAuth=true', data);
  }

  updateDocument(id: number, data: DocumentDto): Observable<DocumentDto> {
    return this.http.put<DocumentDto>(`${this.baseUrl}/${id}` + '?AddAuth=true', data);
  }

  deleteDocument(id: number): Observable<DocumentDto> {
    return this.http.delete<DocumentDto>(`${this.baseUrl}/${id}` + '?AddAuth=true');
  }
}
