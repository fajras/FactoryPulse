import { Component } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ToastrService} from 'ngx-toastr';
import {Router} from '@angular/router';
import {User} from '../../../models/user.model';
import {AuthService} from '../../../services/auth-services/auth.service';

@Component({
    selector: 'app-create-order',
    templateUrl: './create-order.component.html',
    styleUrl: './create-order.component.css',
    standalone: false
})
export class CreateOrderComponent {
  order = {
    orderDate: '',
    deliveryDate: '',
    totalAmount: 0,
  };
  currentStep = 1;
  user?: User;
  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private router: Router,
    private authService: AuthService,
  ) {}
  ngOnInit(): void {
    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
  }
  onLogout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/');
  }
  goBack(): void {

    if (this.currentStep === 1) {
      this.router.navigate(['/dashboard-customer']);
    }
  }
  createOrder(): void {
    const apiUrl = 'http://localhost:7000/order'; // Backend API URL

    this.http
      .post(apiUrl, this.order, {
      })
      .subscribe({
        next: (response) => {
          this.toastr.success('Order created successfully!', 'Success');
          this.router.navigate(['/customer-order-list']);
        },
        error: (err) => {
          console.error('Failed to create order:', err);
          this.toastr.error('Failed to create order.', 'Error');
        },
      });
  }
}
