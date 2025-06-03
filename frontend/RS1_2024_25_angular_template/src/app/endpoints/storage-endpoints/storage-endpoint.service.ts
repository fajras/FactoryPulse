import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MyConfig } from '../../my-config';
import { MyPagedRequest } from '../../helper/my-paged-request';
import { buildHttpParams } from '../../helper/http-params.helper';
import { MyPagedList } from '../../helper/My-Paged-List';
import { Supplier } from '../../models/supplier.model';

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

  getMaterials(request: MyPagedRequest) {
    const params = buildHttpParams(request);
    return this.http.get<MyPagedList<Material>>(
      `${this.baseUrl}?AddAuth=true`,
      { params }
    );
  }

  createMaterial(data: Material): Observable<Material> {
    return this.http.post<Material>(`${this.baseUrl}?AddAuth=true`, data);
  }

  updateMaterialQuantity(id: number, quantity: number): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}/quantity?AddAuth=true`, {
      quantityAvailable: quantity,
    });
  }

  deleteMaterial(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}?AddAuth=true`);
  }

  getLowStockMaterials() {
    return this.http.get<any[]>(`${this.baseUrl}/low-stock?AddAuth=true`);
  }
}
