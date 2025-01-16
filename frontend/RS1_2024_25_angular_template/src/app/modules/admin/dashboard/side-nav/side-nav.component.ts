import {Component, HostListener} from '@angular/core';
import { Router } from '@angular/router';
@Component({
    selector: 'app-side-nav',
    templateUrl: './side-nav.component.html',
    styleUrls: ['./side-nav.component.css'],
    standalone: false
})
export class SideNavComponent {

  constructor(private router: Router) {}

  goToPage(pageNumber: number): void {
    switch (pageNumber) {
      case 1:
        this.router.navigateByUrl('/dashboard');
        break;
      case 2:
        this.router.navigateByUrl('/worker-list');
        break;
      case 3:
        this.router.navigateByUrl('/admin-tasks');
        break;
      case 4:
        this.router.navigateByUrl('/cooperator-list');
        break;
      case 5:
        this.router.navigateByUrl('/customer-list');
        break;
      case 6:
        this.router.navigateByUrl('/admin-orders');
        break;
      case 7:
        this.router.navigateByUrl('/supplier-list');
        break;
      case 8:
        this.router.navigateByUrl('/admin-purchases');
        break;
      case 9:
        this.router.navigateByUrl('/admin-storage');
        break;
      case 10:
        this.router.navigateByUrl('/document-management');
        break;
      case 11:
        this.router.navigateByUrl('/facility');
        break;
      case 12:
        this.router.navigateByUrl('/admin-products');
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
          this.router.navigate(['/dashboard']);
          break;
        case '2':
          this.router.navigate(['/worker-list']);
          break;
        case '3':
          this.router.navigate(['/admin-tasks']);
          break;
        case '4':
          this.router.navigate(['/cooperator-list']);
          break;
        case '5':
          this.router.navigate(['/customer-list']);
          break;
        case '6':
          this.router.navigate(['/admin-orders']);
          break;
        case '7':
          this.router.navigate(['/supplier-list']);
          break;
        case '8':
          this.router.navigate(['/admin-purchases']);
          break;
        case '9':
          this.router.navigate(['/admin-storage']);
          break;
        case '0':
          this.router.navigate(['/document-management']);
          break;
        case "'":
          this.router.navigate(['/facility']);
          break;
        case "+":
          this.router.navigate(['/admin-products']);
          break;
        default:
          break;
      }
    }
  }
  isActive(route: string): boolean {
    return this.router.url === route;
  }
}
