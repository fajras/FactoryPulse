import {Component, Inject, LOCALE_ID, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {OrderStatus} from '../../../Enums/OrderStatusEnum';
import {Order, OrderRequest} from '../../../models/OrderDto';
import {OrderDetailsRequest} from '../../../models/OrderDetailsDto';
import {ProductService} from '../../../endpoints/product-endpoints/product.service';
import {ProductGetAll} from '../../../models/productDto';
import {CooperatorService} from '../../../endpoints/cooperator-endpoints/cooperator.service';
import {Cooperator} from '../../../models/cooperator.model';
import {MyPagedRequest} from '../../../helper/my-paged-request';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatDivider, MatList, MatListItem} from '@angular/material/list';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {DatePipe, NgClass, NgForOf, NgIf} from '@angular/common';
import {MatError} from '@angular/material/form-field';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatCheckbox} from '@angular/material/checkbox';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from '@angular/material/datepicker';
import {ToastrService} from 'ngx-toastr';
import {AudioService} from '../../../services/Audio-service/audio.service';
import {OrderEndpointsService} from '../../../endpoints/order-endpoints/order-endpoints.service';
import {LocationService} from '../../../endpoints/location-endpoints/location.service';
import {LocationDto} from '../../../models/LocationDto';
import {OrderDetailsEndpointsService} from '../../../endpoints/order-endpoints/order-details-endpoints.service';
import {MatNativeDateModule} from '@angular/material/core';
import {TranslatePipe} from '@ngx-translate/core';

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
    MatFormField,
    MatDivider,
    MatNativeDateModule,
    MatIconModule,
    MatDatepickerModule,
    MatDialogClose,
    NgClass,
    TranslatePipe
  ],
  providers: [DatePipe, {provide: LOCALE_ID, useValue: 'bs-BA'}],
  styleUrls: ['./order-create-dialog.component.css']
})
export class OrderCreateDialogComponent implements OnInit {

  orderForm!: FormGroup;
  isEditMode: boolean = false;
  orderDetails: OrderDetailsRequest[] = [];
  orderDetailsToDelete: OrderDetailsRequest[] = [];
  Products: ProductGetAll[] = [];
  Cooperators: Cooperator[] = [];
  isChanged: boolean = false;
  orderStatusArray = Object.keys(OrderStatus).filter(key => isNaN(Number(key)));

  constructor(
    public dialogRef: MatDialogRef<OrderCreateDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      UserID: string,
      Role: string,
      darkMode: boolean,
      Order?: Order,
      isEditMode: boolean
    },
    private productService: ProductService,
    private cooperatorService: CooperatorService,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private audioService: AudioService,
    private orderService: OrderEndpointsService,
    private locationService: LocationService,
    private orderDetailsService: OrderDetailsEndpointsService,
    public datePipe: DatePipe
  ) {
  }

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: data => this.Products = data
    });

    if (this.data.Role == 'Admin') {
      const request: MyPagedRequest = {pageNumber: 1, pageSize: 999};
      this.cooperatorService.getCooperators(request).subscribe({
        next: data => this.Cooperators = data.dataItems
      });
    }

    this.orderForm = this.fb.group({
      orderDate: [new Date(), Validators.required],
      deliveryDate: [new Date(), Validators.required],
      status: [OrderStatus["Pending Approval"], Validators.required],
      isAssignedToCooperator: [false],
      cooperator: [null],
      totalAmount: [0, Validators.required],
      country: [null, Validators.required],
      city: [null, Validators.required],
      postalCode: [null, Validators.required],
      stateOrProvince: [null, Validators.required],
      address: [null, Validators.required],
      productID: [null, Validators.required],
      quantity: [0, Validators.required]
    });

    this.isEditMode = this.data.isEditMode;
    if (this.isEditMode && (this.data.Order != undefined || this.data.Order != null)) {
      this.editMode();
    }
  }

  hasError(controlName: string, errorName: string): boolean {
    return this.orderForm.controls[controlName]?.hasError(errorName);
  }

  stringToEnum(value: string): OrderStatus {
    return OrderStatus[value as keyof typeof OrderStatus];
  }

  addOrderDetail(): void {
    const productID = this.orderForm.value.productID;
    this.productService.getProduct(productID).subscribe({
      next: data => {
        const detail: OrderDetailsRequest = {
          orderID: '', // Assuming this remains empty or is set elsewhere
          productID: productID,
          quantity: this.orderForm.value.quantity,
          product: data
        };
        const existingDetail = this.orderDetails.find(od =>
          od.productID === detail.productID
        );

        if (existingDetail) {
          existingDetail.quantity += detail.quantity;
        } else {
          this.orderDetails.push(detail);
        }

        this.isChanged = true;
        this.updateTotalAmount();
      }
    });
  }

  removeOrderDetail(index: number): void {
    const deleted = this.orderDetails.splice(index, 1);
    this.orderDetailsToDelete.push(deleted[0]);
    this.updateTotalAmount();
  }

  deleteOrderDetails(): void {
    this.orderDetailsToDelete.forEach((detail: OrderDetailsRequest) => {
      if (this.data.Order != undefined || this.data.Order != null)
        this.orderDetailsService.deleteOrderDetails(this.data.Order?.orderID, detail.productID).subscribe({
          next: data => {
          }
        })
    });
  }

  updateTotalAmount(): void {
    const total = this.orderDetails.reduce((sum, detail) => {
      const product = this.Products.find(p => p.productID === detail.productID);
      return sum + ((product?.unitPrice || 0) * detail.quantity);
    }, 0);
    this.orderForm.patchValue({totalAmount: total});
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onCreateOrder(): void {
    if (this.orderForm.valid && this.orderDetails.length > 0) {
      const newOrder: OrderRequest = {
        orderID: '00000000-0000-0000-0000-000000000000',
        orderDate: this.datePipe.transform(this.orderForm.value.orderDate, 'yyyy-MM-dd') ?? '2025-1-1',
        deliveryDate: this.datePipe.transform(this.orderForm.value.deliveryDate, 'yyyy-MM-dd') ?? '2025-1-1',
        status: this.orderForm.value.status,
        isAssignedToCooperator: this.orderForm.value.isAssignedToCooperator,
        totalAmount: this.orderForm.value.totalAmount,
        locationID: 0,
        customerID: 0,
        userID: this.data.UserID,
        assignedToCooperatorId: this.orderForm.value.cooperator
      };

      const newLocation: LocationDto = {
        country: this.orderForm.value.country,
        city: this.orderForm.value.city,
        address: this.orderForm.value.address,
        postalCode: this.orderForm.value.postalCode,
        stateOrProvince: this.orderForm.value.stateOrProvince,
        locationID: 0
      }

      this.locationService.createLocation(newLocation).subscribe(
        {
          next: data => {
            newOrder.locationID = data.locationID;
            this.orderService.createOrder(newOrder).subscribe({
              next: data => {
                this.orderDetails.forEach((orderDetails: OrderDetailsRequest) => {
                  orderDetails.orderID = data.orderID;
                  this.orderDetailsService.createOrderDetails(orderDetails).subscribe({
                    next: data => {
                    }
                  })
                });
                this.dialogRef.close();
              }
            });
          }
        }
      );
    } else {
      this.orderForm.markAllAsTouched();
      this.toastr.error('Your order has no items or fields are missing!', 'ERROR:');
      this.audioService.playErrorAudio();
    }
  }

  clearCooperator() {
    this.orderForm.patchValue({cooperator: 0});
  }

  //Loads a data into form if user wants to edit existing data from the table
  editMode(): void {
    this.loadOrder();
  }

  loadOrder(): void {
    if (this.data.Order != undefined || this.data.Order != null)
      this.orderDetailsService.getOrderDetails(this.data.Order?.orderID).subscribe(
        {
          next: data => {
            this.orderDetails = data;
          }
        });

    let location: LocationDto;
    if (this.data.Order != undefined || this.data.Order != null) {
      this.locationService.getLocation(this.data.Order?.locationID).subscribe({
        next: data => {
          location = data;
          this.orderForm.patchValue({
            orderDate: this.datePipe.transform(this.data.Order?.orderDate, 'yyyy-MM-dd'),
            deliveryDate: this.datePipe.transform(this.data.Order?.deliveryDate, 'yyyy-MM-dd'),
            status: this.data.Order?.status,
            isAssignedToCooperator: this.data.Order?.isAssignedToCooperator,
            cooperator: this.data.Order?.assignedToCooperatorId,
            totalAmount: this.data.Order?.totalAmount,
            country: location.country,
            city: location.city,
            postalCode: location.postalCode,
            stateOrProvince: location.stateOrProvince,
            address: location.address,
            productID: 1,
            quantity: 1,
          });
        }
      });
    }
  }

  saveOrder(): void {
    const newLocation: LocationDto = {
      country: this.orderForm.value.country,
      city: this.orderForm.value.city,
      address: this.orderForm.value.address,
      postalCode: this.orderForm.value.postalCode,
      stateOrProvince: this.orderForm.value.stateOrProvince,
      locationID: 0
    }

    const newOrder: OrderRequest = {
      orderID: '00000000-0000-0000-0000-000000000000',
      orderDate: this.datePipe.transform(this.orderForm.value.orderDate, 'yyyy-MM-dd') ?? '2025-1-1',
      deliveryDate: this.datePipe.transform(this.orderForm.value.deliveryDate, 'yyyy-MM-dd') ?? '2025-1-1',
      status: this.orderForm.value.status,
      isAssignedToCooperator: this.orderForm.value.isAssignedToCooperator,
      totalAmount: this.orderForm.value.totalAmount,
      locationID: 0,
      customerID: 0,
      userID: this.data.UserID,
      assignedToCooperatorId: this.orderForm.value.cooperator
    };

    this.locationService.createLocation(newLocation).subscribe(
      {
        next: data => {
          newOrder.locationID = data.locationID;
          if (this.data.Order != undefined || this.data.Order != null)
            this.orderService.updateOrder(this.data.Order?.orderID, newOrder).subscribe({
              next: data => {
                this.orderDetails.forEach((orderDetails: OrderDetailsRequest) => {
                  orderDetails.orderID = data.orderID;
                  this.orderDetailsService.createOrderDetails(orderDetails).subscribe({
                    next: data => {
                    },
                  })
                });
                this.dialogRef.close();
              }
            });
        }
      });
  }
}
