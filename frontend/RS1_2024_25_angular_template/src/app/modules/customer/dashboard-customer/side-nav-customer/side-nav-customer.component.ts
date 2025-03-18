import {Component, HostListener} from '@angular/core';
import {Router} from '@angular/router';

@Component({
    selector: 'app-side-nav-customer',
    templateUrl: './side-nav-customer.component.html',
    styleUrl: './side-nav-customer.component.css',
    standalone: false
})
export class SideNavCustomerComponent {

  constructor(private router: Router) {}

  goToPage(pageNumber: number): void {
    switch (pageNumber) {
      case 1:
        this.router.navigateByUrl('customer/dashboard-customer');
        break;
      case 2:
        this.router.navigateByUrl('customer/create-order');
        break;
      case 3:
        this.router.navigateByUrl('customer/customer-order-list');
        break;
      case 4:
        this.router.navigateByUrl('/');
        break;

      default:
        console.error(`Invalid page number: ${pageNumber}`);
        break;
    }
  }
  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (event.ctrlKey) {
      switch (event.key) {
        case '1':
          this.router.navigate(['customer/dashboard-customer']);
          break;
        case '2':
          this.router.navigate(['customer/create-order']);
          break;
        case '3':
          this.router.navigate(['customer/customer-order-list']);
          break;
        case '4':
          this.router.navigate(['/']);
          break;

      }
    }
  }
  isActive(route: string): boolean {
    return this.router.url === route;
  }
}
