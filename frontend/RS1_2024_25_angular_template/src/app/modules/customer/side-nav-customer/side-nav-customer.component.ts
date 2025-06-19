import {Component, HostListener} from '@angular/core';
import {Router} from '@angular/router';
import {LanguageService} from '../../../services/language.service';
import {AudioService} from '../../../services/Audio-service/audio.service';

@Component({
  selector: 'app-side-nav-customer',
  templateUrl: './side-nav-customer.component.html',
  styleUrl: './side-nav-customer.component.css',
  standalone: false,
})
export class SideNavCustomerComponent {
  constructor(
    private router: Router,
    public languageService: LanguageService,
    public audioService: AudioService,
  ) {
  }

  goToPage(pageNumber: number): void {
    switch (pageNumber) {
      case 1:
        this.router.navigateByUrl('/customer/customer-order-list');
        break;
      case 2:
        this.router.navigateByUrl('/customer/customer-product-list');
        break;
      default:
        break;
    }
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (event.ctrlKey) {
      switch (event.key) {
        case '1':
          this.router.navigate(['cooperator/cooperator-available-orders']);
          break;
        case '2':
          this.router.navigate(['cooperator/cooperator-my-orders']);
          break;
        case '3':
          this.router.navigate(['cooperator/cooperator-document-management']);
          break;
      }
    }
  }

  isActive(route: string): boolean {
    return this.router.url.includes(route);
  }

  changeLanguage(lang: string) {
    this.languageService.changeLanguage(lang);
  }
}
