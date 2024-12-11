import { Component } from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-side-nav-customer',
  templateUrl: './side-nav-customer.component.html',
  styleUrl: './side-nav-customer.component.css'
})
export class SideNavCustomerComponent {

  constructor(private router: Router) {}

  goToPage(pageNumber: number): void {
    switch (pageNumber) {
      case 1:
        this.router.navigateByUrl('/dashboard-customer');
        break;
      case 2:
        this.router.navigateByUrl('/create-order');
        break;
      case 3:
        this.router.navigateByUrl('/customer-order-list');
        break;
      case 4:
        this.router.navigateByUrl('/');
        break;

      default:
        console.error(`Invalid page number: ${pageNumber}`);
        break;
    }
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }
}
