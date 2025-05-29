import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import {
  PurchaseOrderGetDto,
  PurchaseOrderService,
} from '../../../endpoints/purchase-order-endpoints/purchaseorder.service';
import { User } from '../../../models/user.model';
import { AudioService } from '../../../services/Audio-service/audio-service.service';
import { AuthService } from '../../../services/auth-services/auth.service';
import { ThemeService } from '../../../services/Theme-service/theme.service';
import { SupplierService } from '../../../endpoints/supplier-endpoints/supplier.service';

@Component({
  selector: 'app-supplier-orders',
  templateUrl: './supplier-orders.component.html',
  styleUrl: './supplier-orders.component.css',
  standalone: false,
})
export class SupplierOrdersComponent {
  addPurchase() {
    this.router.navigate(['admin/purchase-add']);
  }

  user?: User;
  isDarkMode: boolean = false;
  currentStep: number = 1;
  searchQuery: string = '';
  allOrders: PurchaseOrderGetDto[] = [];
  filteredOrders: PurchaseOrderGetDto[] = [];
  expandedOrders: number[] = [];
  selectedSupplierOrders: PurchaseOrderGetDto[] = [];
  selectedSupplierID: number = 0;

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService,
    public themeService: ThemeService,
    private purchaseService: PurchaseOrderService,
    private audioService: AudioService,
    private supplierService: SupplierService
  ) {}

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode) => (this.isDarkMode = mode));

    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
        this.loadSupplierIdAndOrders();
      },
    });

    this.user = this.authService.getuser();
  }
  expandedOrderId: number | null = null;

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
  }
  updateStatus(orderId: number, newStatus: string): void {
    this.purchaseService.updateOrderStatus(orderId, newStatus).subscribe({
      next: () => {
        this.toastr.success(`Order marked as ${newStatus}.`, 'Success');
        const order = this.selectedSupplierOrders.find(
          (o) => o.purchaseOrderID === orderId
        );
        if (order) order.status = newStatus;
      },
      error: () => {
        this.audioService.playErrorAudio();
        this.toastr.error(`Failed to update status to ${newStatus}.`, 'Error');
      },
    });
  }

  onLogout(): void {
    this.audioService.playClickAudio();
    this.authService.logout();
    this.router.navigateByUrl('/');
  }

  goBack(): void {
    if (this.currentStep === 1) {
      this.router.navigate(['admin/dashboard']);
    }
  }

  loadSupplierIdAndOrders(): void {
    console.log('Nece');
    this.supplierService.getMySupplierInfo().subscribe({
      next: (res) => {
        this.selectedSupplierID = res.supplierID;
        console.log('Supplier ID:', this.selectedSupplierID);

        this.purchaseService.getAll().subscribe({
          next: (orders) => {
            this.allOrders = orders;
            this.selectedSupplierOrders = orders.filter(
              (o) => o.supplierID === this.selectedSupplierID
            );
          },
          error: (err) => {
            this.audioService.playErrorAudio();
            this.toastr.error('Failed to load orders.', 'Error');
          },
        });
      },
      error: (err: any) => {
        this.audioService.playErrorAudio();
        this.toastr.error('Failed to load supplier info.', 'Error');
      },
    });
  }

  filterOrders(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredOrders = this.allOrders.filter((order) =>
      (order as any).supplierName?.toLowerCase().includes(query)
    );
  }

  toggleDetails(orderId: number): void {
    if (this.expandedOrders.includes(orderId)) {
      this.expandedOrders = this.expandedOrders.filter((id) => id !== orderId);
    } else {
      this.expandedOrders.push(orderId);
    }
  }

  editOrder(orderId: number): void {
    this.router.navigate(['admin/purchase-edit', orderId]);
  }

  deleteOrder(orderId: number): void {
    this.purchaseService.delete(orderId).subscribe({
      next: () => {
        this.allOrders = this.allOrders.filter(
          (order) => order.purchaseOrderID !== orderId
        );
        this.filteredOrders = this.filteredOrders.filter(
          (order) => order.purchaseOrderID !== orderId
        );
        this.toastr.success('Purchase order deleted.', 'Success');
      },
      error: (err) => {
        this.audioService.playErrorAudio();
        this.toastr.error('Failed to delete purchase order.', 'Error');
      },
    });
  }
}
