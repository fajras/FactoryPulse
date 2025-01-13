import { Injectable } from '@angular/core';
import {MyConfig} from '../../my-config';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {DocumentDto} from '../../models/documentDto';

@Injectable({
  providedIn: 'root'
})
export class DocumentService {

  private baseUrl = `${MyConfig.api_address}/api/Document`;

  constructor(private http: HttpClient) { }

  getDocuments(pageNumber:number,pageSize:number,role:string): Observable<DocumentDto[]> {
    return this.http.get<DocumentDto[]>(`${this.baseUrl}/${pageNumber}/${pageSize}/${role}`);
  }

  getDocument(id: number): Observable<DocumentDto> {
    return this.http.get<DocumentDto>(`${this.baseUrl}/${id}`);
  }

  createDocument(data: DocumentDto): Observable<DocumentDto> {
    return this.http.post<DocumentDto>(`${this.baseUrl}`, data);
  }

  updateDocument(id: number, data: DocumentDto): Observable<DocumentDto> {
    return this.http.put<DocumentDto>(`${this.baseUrl}/${id}`, data);
  }

  deleteDocument(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
