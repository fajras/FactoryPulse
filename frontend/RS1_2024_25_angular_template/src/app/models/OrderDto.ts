export interface Order {
  orderID: string;
  customerID: number;
  customerName: string;
  orderDate: Date;
  deliveryDate: Date;
  status: string;
  totalAmount: number;
  isAssignedToCooperator: boolean;
  assignedToCooperatorId?: number;
}
