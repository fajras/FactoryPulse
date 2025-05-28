import {Product} from './productDto';
import {LocationDto} from './LocationDto';

export interface OrderDetails {
  orderID: string;
  productID: number;
  quantity: number;
  product: Product;
  unitPrice: number;
  location: LocationDto;
  locationID: number;
}

export interface OrderRequest {
  orderID: string;
  productID: string;
  quantity: number;
  locationID: number;
}
