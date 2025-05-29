import { HttpClient } from '@angular/common/http';
import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../../../services/Theme-service/theme.service';
import { ToastrService } from 'ngx-toastr';
import {
  Facility,
  FacilityEndpointService,
} from '../../../endpoints/facility-endpoint/facility-endpoint.service';
import { User } from '../../../models/user.model';
import { AudioService } from '../../../services/Audio-service/audio-service.service';
import { AuthService } from '../../../services/auth-services/auth.service';
import {
  PurchaseOrder,
  PurchaseOrderGetDto,
  PurchaseOrderService,
} from '../../../endpoints/purchase-order-endpoints/purchaseorder.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-admin-purchases',
  templateUrl: './admin-purchases.component.html',
  styleUrl: './admin-purchases.component.css',
  standalone: false,
})
export class AdminPurchasesComponent implements OnInit {
  addPurchase() {
    this.router.navigate(['admin/purchase-add']);
  }

  user?: User;
  isDarkMode: boolean = false;
  currentStep: number = 1;
  allOrders: PurchaseOrderGetDto[] = [];
  expandedOrders: number[] = [];
  filteredOrders: any;
  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService,
    public themeService: ThemeService,
    private purchaseService: PurchaseOrderService,
    private audioService: AudioService
  ) {}

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode) => (this.isDarkMode = mode));

    this.authService.user().subscribe({
      next: (response) => (this.user = response),
    });

    this.user = this.authService.getuser();
    this.loadOrders();
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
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

  loadOrders(): void {
    this.purchaseService.getAll().subscribe({
      next: (orders) => {
        this.allOrders = orders;
        this.filteredOrders = orders;
      },
      error: (err) => {
        this.audioService.playErrorAudio();
        this.toastr.error('Failed to load orders.', 'Error');
      },
    });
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
          (order: { purchaseOrderID: number }) =>
            order.purchaseOrderID !== orderId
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
