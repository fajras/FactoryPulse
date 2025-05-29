import { Injectable } from '@angular/core';
import { MyConfig } from '../../my-config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../../models/productDto';
import { MyPagedRequest } from '../../helper/my-paged-request';
import { buildHttpParams } from '../../helper/http-params.helper';
import { MyPagedList } from '../../helper/My-Paged-List';
import { Supplier } from '../../models/supplier.model';

export interface ProductGetAllRequest extends MyPagedRequest {
  Status: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class PurchaseOrderService {
  private baseUrl = `${MyConfig.api_address}/PurchaseOrders`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<PurchaseOrderGetDto[]> {
    return this.http.get<PurchaseOrderGetDto[]>(`${this.baseUrl}?AddAuth=true`);
  }

  getById(id: number): Observable<PurchaseOrderGetDto> {
    return this.http.get<PurchaseOrderGetDto>(
      `${this.baseUrl}/${id}?AddAuth=true`
    );
  }

  create(data: CreatePurchaseOrderDto): Observable<PurchaseOrderGetDto> {
    return this.http.post<PurchaseOrderGetDto>(
      `${this.baseUrl}?AddAuth=true`,
      data
    );
  }
  accept(id: number): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/accept/${id}`, {});
  }

  update(id: number, data: CreatePurchaseOrderDto): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}?AddAuth=true`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}?AddAuth=true`);
  }

  deleteDetail(detailId: number): Observable<void> {
    return this.http.delete<void>(
      `${this.baseUrl}/details/${detailId}?AddAuth=true`
    );
  }
  updateOrderStatus(id: number, status: string): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/update-status/${id}`,
      JSON.stringify(status),
      { headers: { 'Content-Type': 'application/json' } }
    );
  }
}

export interface PurchaseOrderDetailDto {
  materialName: string;
  quantity: number;
  unitPrice: number;
}

export interface CreatePurchaseOrderDto {
  supplierID: number;
  orderDate: Date;
  expectedDeliveryDate: Date;
  status: string;
  orderDetails: PurchaseOrderDetailDto[];
}

export interface PurchaseOrderGetDto {
  purchaseOrderID: number;
  supplierID: number;
  supplierName: string;
  orderDate: Date;
  expectedDeliveryDate: Date;
  status: string;
  orderDetails: PurchaseOrderDetailDto[];
}
export interface PurchaseOrder {
  purchaseOrderID?: number;
  supplierID: number;
  supplier?: Supplier;
  orderDate: Date | string;
  expectedDeliveryDate: Date | string;
  status?: string;
  orderDetails: PurchaseOrderDetail[];
}

export interface PurchaseOrderDetail {
  orderDetailID?: number;
  materialName: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderDetailDto {
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface PurchaseOrderDto {
  purchaseOrderID: number;
  orderDate: Date;
  expectedDeliveryDate: Date;
  status: string;
  orderDetails: OrderDetailDto[];
}
