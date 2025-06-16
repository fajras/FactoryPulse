import {Product} from './productDto';

export interface OrderDetails {
  orderID: string;
  productID: number;
  quantity: number;
  product: Product;
  unitPrice: number;
}

export interface OrderDetailsRequest {
  product?: Product;
  orderID: string;
  productID: number;
  quantity: number;
}
