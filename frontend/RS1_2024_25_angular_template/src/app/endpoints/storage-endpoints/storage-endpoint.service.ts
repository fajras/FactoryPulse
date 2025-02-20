import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MyConfig } from '../../my-config';

export interface Material {
  materialID: number;
  materialName: string;
  unitOfMeasure: string;
  quantityAvailable: number;
  reorderLevel: number;
  status: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class StorageEndpointService {
  private baseUrl = `${MyConfig.api_address}/material`;

  constructor(private http: HttpClient) {}

  getMaterials(): Observable<Material[]> {
    return this.http.get<Material[]>(`${this.baseUrl}?AddAuth=true`);
  }



  createMaterial(data: Material): Observable<Material> {
    return this.http.post<Material>(this.baseUrl, data);
  }



  updateMaterialQuantity(id: number, quantity: number): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}/quantity?AddAuth=true`, { quantityAvailable: quantity });
  }

  deleteMaterial(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}?AddAuth=true`);
  }
}
