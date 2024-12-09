import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.css']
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
        this.router.navigateByUrl('/tasks');
        break;
      case 4:
        this.router.navigateByUrl('/cooperator-list');
        break;
      case 5:
        this.router.navigateByUrl('/customer-list');
        break;
      case 7:
        this.router.navigateByUrl('/supplier-list');
        break;
      case 10:
//window.location.href = "http://localhost:4200/document-management";
        this.router.navigateByUrl('/document-management');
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
