import {OrderStatus} from '../Enums/OrderStatusEnum';
import {LocationDto} from './LocationDto';

export interface Order {
  orderID: string;
  customerID: number;
  customerName: string;
  orderDate: Date;
  deliveryDate: Date;
  status: OrderStatus;
  totalAmount: number;
  isAssignedToCooperator: boolean;
  assignedToCooperatorId?: number;
  location: LocationDto;
  locationID: number;
}

export interface OrderRequest {
  orderID: string;
  customerID: number;
  orderDate: string;
  deliveryDate: string;
  status: OrderStatus;
  totalAmount: number;
  isAssignedToCooperator: boolean;
  assignedToCooperatorId?: number;
  locationID: number;
  userID: string;
}
