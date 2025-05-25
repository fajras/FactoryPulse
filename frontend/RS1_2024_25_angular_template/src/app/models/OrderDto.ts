import {OrderStatus} from '../Enums/OrderStatusEnum';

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
}

export interface OrderRequest {
  orderID: string;
  customerID: number;
  orderDate: Date;
  deliveryDate: Date;
  status: OrderStatus;
  totalAmount: number;
  isAssignedToCooperator: boolean;
  assignedToCooperatorId?: number;
}
