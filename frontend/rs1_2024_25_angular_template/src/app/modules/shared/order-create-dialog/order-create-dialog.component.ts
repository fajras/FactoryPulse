import {Component, Inject, OnInit} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import { OrderStatus } from '../../../Enums/OrderStatusEnum';
import { OrderRequest } from '../../../models/OrderDto';

import {NgClass, NgForOf, NgIf} from '@angular/common';
import { FormsModule } from '@angular/forms';
import {MatDatepicker, MatDatepickerInput, MatDatepickerToggle} from '@angular/material/datepicker';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatCheckbox} from '@angular/material/checkbox';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatOption, MatSelect} from '@angular/material/select';
import {OrderDetailsRequest} from '../../../models/OrderDetailsDto';
import {MatList, MatListItem} from '@angular/material/list';
import { MatIcon } from '@angular/material/icon';
import {deleteDoc} from '@angular/fire/firestore';
import {ProductService} from '../../../endpoints/product-endpoints/product.service';
import {ProductGetAll} from '../../../models/productDto';


@Component({
  selector: 'app-order-create-dialog',
  standalone: true,
  templateUrl: './order-create-dialog.component.html',
  imports: [
    MatDialogTitle,
    NgClass,
    MatDialogContent,
    MatLabel,
    MatFormField,
    FormsModule,
    MatInput,
    NgForOf,
    MatDialogActions,
    MatButton,
    MatDialogTitle,
    MatDialogContent,
    NgIf,
    MatListItem,
    MatList,
    MatIconButton,
    MatIcon,
    MatCheckbox,
    MatOption,
    MatSelect,
    MatDatepicker,
    MatDatepickerToggle,
    MatDatepickerInput
  ],
  styleUrl: './order-create-dialog.component.css'
})
export class OrderCreateDialogComponent implements OnInit {

  ngOnInit()
  {
    this.productService.getAllProducts().subscribe({
      next: data => {
        this.Products=data;
      }
    });
  }

  newOrder: OrderRequest = {
   orderID:'',
    orderDate: new Date(),
    deliveryDate: new Date(),
    status: OrderStatus["Pending Approval"],
    isAssignedToCooperator: false,
    totalAmount: 0,
    locationID:0,
    customerID:0,
  };

  newOrderDetail: OrderDetailsRequest = {
    orderID: '',
    productID: 0,
    quantity: 1
  };

  Products:ProductGetAll[]=[];

  orderDetails: OrderDetailsRequest[] = [];

  orderStatusArray = Object.keys(OrderStatus).filter(key => isNaN(Number(key)));

  constructor(
    public dialogRef: MatDialogRef<OrderCreateDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      CustomerID: number,
      Role: string,
      darkMode: boolean,
    },
    public productService: ProductService,
  )
  {

  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onCreateOrder(): void {
    if (this.newOrder.customerID && this.newOrder.orderDate && this.newOrder.deliveryDate && this.newOrder.status) {

      this.dialogRef.close();
    }
  }

  stringToEnum(value: string): OrderStatus {
    return OrderStatus[value as keyof typeof OrderStatus];
  }

  addOrderDetail() {
    if (this.newOrderDetail.productID && this.newOrderDetail.quantity > 0) {
      // Set orderID same as main order
      this.newOrderDetail.orderID = this.newOrder.orderID;

      this.orderDetails.push({ ...this.newOrderDetail });
      this.updateTotalAmount();

      // Reset detail input
      this.newOrderDetail = {
        orderID: '',
        productID: 0,
        quantity: 1
      };
    }
  }

  removeOrderDetail(index: number) {
    this.orderDetails.splice(index, 1);
    this.updateTotalAmount();
  }

  updateTotalAmount() {
    this.newOrder.totalAmount = this.orderDetails.reduce((sum, detail) => {
      const price = this.Products.filter(p=>p.productID === detail.productID)[0].unitPrice;
      return sum + (price * detail.quantity);
    }, 0);
  }

  protected readonly deleteDoc = deleteDoc;
}
