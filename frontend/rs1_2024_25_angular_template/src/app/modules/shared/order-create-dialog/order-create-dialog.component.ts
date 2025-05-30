import { Component, Inject, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import { OrderStatus } from '../../../Enums/OrderStatusEnum';
import { OrderRequest } from '../../../models/OrderDto';
import { OrderDetailsRequest } from '../../../models/OrderDetailsDto';
import { ProductService } from '../../../endpoints/product-endpoints/product.service';
import { ProductGetAll } from '../../../models/productDto';
import { CooperatorService } from '../../../endpoints/cooperator-endpoints/cooperator.service';
import { Cooperator } from '../../../models/cooperator.model';
import { MyPagedRequest } from '../../../helper/my-paged-request';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatList, MatListItem} from '@angular/material/list';
import { MatIcon } from '@angular/material/icon';
import {NgForOf, NgIf} from '@angular/common';
import {MatError} from '@angular/material/form-field';
import {MatInput,MatLabel,MatFormField} from '@angular/material/input';
import {MatSelect,MatOption} from '@angular/material/select';
import {MatCheckbox} from '@angular/material/checkbox';
import {MatDatepicker, MatDatepickerInput, MatDatepickerToggle} from '@angular/material/datepicker';
import {ToastrService} from 'ngx-toastr';
import {AudioService} from '../../../services/Audio-service/audio.service';

@Component({
  selector: 'app-order-create-dialog',
  templateUrl: './order-create-dialog.component.html',
  imports: [
    MatDialogActions,
    MatButton,
    MatListItem,
    MatIcon,
    MatIconButton,
    NgForOf,
    MatError,
    ReactiveFormsModule,
    MatInput,
    MatFormField,
    MatOption,
    MatSelect,
    MatCheckbox,
    MatDatepicker,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatDialogContent,
    MatList,
    NgIf,
    MatDialogTitle,
    MatFormField,
    MatLabel,
    MatFormField
  ],
  styleUrls: ['./order-create-dialog.component.css']
})
export class OrderCreateDialogComponent implements OnInit {

  orderForm!: FormGroup;
  orderDetails: OrderDetailsRequest[] = [];
  Products: ProductGetAll[] = [];
  Cooperators: Cooperator[] = [];
  orderStatusArray = Object.keys(OrderStatus).filter(key => isNaN(Number(key)));

  constructor(
    public dialogRef: MatDialogRef<OrderCreateDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      CustomerID: number,
      Role: string,
      darkMode: boolean,
    },
    private productService: ProductService,
    private cooperatorService: CooperatorService,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private audioService: AudioService
  ) { }

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: data => this.Products = data
    });

    const request: MyPagedRequest = { pageNumber: 1, pageSize: 999 };
    this.cooperatorService.getCooperators(request).subscribe({
      next: data => this.Cooperators = data.dataItems
    });

    this.orderForm = this.fb.group({
      orderDate: [new Date(), Validators.required],
      deliveryDate: [new Date(), Validators.required],
      status: [OrderStatus["Pending Approval"], Validators.required],
      isAssignedToCooperator: [false],
      cooperator: [null],
      totalAmount: [0, Validators.required],
      productID: [null, Validators.required],
      quantity: [null, Validators.required],
    });
  }

  hasError(controlName: string, errorName: string): boolean {
    return this.orderForm.controls[controlName]?.hasError(errorName);
  }

  stringToEnum(value: string): OrderStatus {
    return OrderStatus[value as keyof typeof OrderStatus];
  }

  addOrderDetail(): void {
      const detail: OrderDetailsRequest = {
        orderID: '',
        productID: this.orderForm.value.productID,
        quantity: this.orderForm.value.quantity
      };
      this.orderDetails.push(detail);
      this.updateTotalAmount();
  }

  removeOrderDetail(index: number): void {
    this.orderDetails.splice(index, 1);
    this.updateTotalAmount();
  }

  updateTotalAmount(): void {
    const total = this.orderDetails.reduce((sum, detail) => {
      const product = this.Products.find(p => p.productID === detail.productID);
      return sum + ((product?.unitPrice || 0) * detail.quantity);
    }, 0);
    this.orderForm.patchValue({ totalAmount: total });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onCreateOrder(): void {
    if (this.orderForm.valid && this.orderDetails.length > 0) {
      const newOrder: OrderRequest = {
        orderID: '',
        orderDate: this.orderForm.value.orderDate,
        deliveryDate: this.orderForm.value.deliveryDate,
        status: this.orderForm.value.status,
        isAssignedToCooperator: this.orderForm.value.isAssignedToCooperator,
        totalAmount: this.orderForm.value.totalAmount,
        locationID: 0,
        customerID: this.data.CustomerID,
        userID: '',
        assignedToCooperatorId: this.orderForm.value.cooperator
      };
      this.dialogRef.close({ order: newOrder, orderDetails: this.orderDetails });
    } else {
      this.orderForm.markAllAsTouched();
      this.toastr.error('Your order has no items!','ERROR:');
      this.audioService.playErrorAudio();
    }
  }
}
