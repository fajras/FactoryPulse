import {Product} from './productDto';
import {LocationDto} from './LocationDto';

export interface OrderDetails {
  orderID: string;
  productID: number;
  quantity: number;
  product: Product;
  unitPrice: number;
}

export interface OrderDetailsRequest {
  orderID: string;
  productID: number;
  quantity: number;
}
