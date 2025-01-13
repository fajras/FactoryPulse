import {Component, HostListener} from '@angular/core';
import {Router} from '@angular/router';

@Component({
    selector: 'app-side-nav-supplier',
    templateUrl: './side-nav-supplier.component.html',
    styleUrl: './side-nav-supplier.component.css',
    standalone: false
})
export class SideNavSupplierComponent {
  constructor(private router: Router) {}

  goToPage(pageNumber: number): void {
    switch (pageNumber) {
      case 1:
        this.router.navigateByUrl('/dashboard-supplier');
        break;
      case 2:
        this.router.navigateByUrl('/supplier-orders');
        break;
      case 3:
        this.router.navigateByUrl('/supplier-offers');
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
          this.router.navigate(['/dashboard-supplier']);
          break;
        case '2':
          this.router.navigate(['/supplier-orders']);
          break;
        case '3':
          this.router.navigate(['/supplier-offers']);
          break;


      }
    }
  }
  isActive(route: string): boolean {
    return this.router.url === route;
  }
}
