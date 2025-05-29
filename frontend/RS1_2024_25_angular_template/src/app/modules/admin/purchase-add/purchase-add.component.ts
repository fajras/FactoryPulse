import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import {
  PurchaseOrderService,
  CreatePurchaseOrderDto,
} from '../../../endpoints/purchase-order-endpoints/purchaseorder.service';
import { SupplierService } from '../../../endpoints/supplier-endpoints/supplier.service';
import { AudioService } from '../../../services/Audio-service/audio-service.service';
import { SupplierName } from '../../../models/supplier.model';

@Component({
  selector: 'app-purchase-add',
  templateUrl: './purchase-add.component.html',
  styleUrls: ['./purchase-add.component.css'],
  standalone: false,
})
export class PurchaseAddComponent implements OnInit {
  suppliers: SupplierName[] = [];

  purchaseOrder: CreatePurchaseOrderDto = {
    supplierID: 0,
    orderDate: new Date(),
    expectedDeliveryDate: new Date(),
    status: 'created',
    orderDetails: [],
  };

  constructor(
    private purchaseService: PurchaseOrderService,
    private supplierService: SupplierService,
    private toastr: ToastrService,
    private router: Router,
    private audioService: AudioService
  ) {}

  ngOnInit(): void {
    this.loadSuppliers();
    this.addDetail();
  }

  loadSuppliers(): void {
    this.supplierService.getSupplierName().subscribe({
      next: (data) => {
        this.suppliers = data;
        console.log('Loaded suppliers:', data);
      },
      error: (err) => {
        this.audioService.playErrorAudio();
        this.toastr.error('Failed to load suppliers.', 'Error');
        console.error(err);
      },
    });
  }

  addDetail(): void {
    this.purchaseOrder.orderDetails.push({
      materialName: '',
      quantity: null as any as number,
      unitPrice: null as any as number,
    });
  }

  removeDetail(index: number): void {
    this.purchaseOrder.orderDetails.splice(index, 1);
  }

  addPurchaseOrder(): void {
    this.purchaseOrder.status = 'created';

    this.purchaseService.create(this.purchaseOrder).subscribe({
      next: () => {
        this.toastr.success('Purchase order added successfully!', 'Success');
        this.router.navigate(['/admin/admin-purchases']);
      },
      error: (err) => {
        this.audioService.playErrorAudio();
        this.toastr.error('Failed to add purchase order.', 'Error');
        console.error(err);
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  goBackOnce(): void {
    this.router.navigate(['/admin/admin-purchases']);
  }
}
