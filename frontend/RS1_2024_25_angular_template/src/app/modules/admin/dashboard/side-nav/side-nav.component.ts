import {Component, HostListener} from '@angular/core';
import {Router} from '@angular/router';
import {LanguageService} from '../../../../services/language.service';
import {AudioService} from '../../../../services/Audio-service/audio.service';

@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.css'],
  standalone: false,
})
export class SideNavComponent {
  constructor(
    private router: Router,
    public languageService: LanguageService,
    public audioService: AudioService,
  ) {
  }

  goToPage(pageNumber: number): void {
    switch (pageNumber) {
      case 1:
        this.router.navigateByUrl('admin/dashboard');
        break;
      case 2:
        this.router.navigateByUrl('admin/worker-list');
        break;
      case 3:
        this.router.navigateByUrl('admin/admin-tasks');
        break;
      case 4:
        this.router.navigateByUrl('admin/cooperator-list');
        break;
      case 5:
        this.router.navigateByUrl('admin/customer-list');
        break;
      case 6:
        this.router.navigateByUrl('admin/admin-orders');
        break;
      case 7:
        this.router.navigateByUrl('admin/supplier-list');
        break;
      case 8:
        this.router.navigateByUrl('admin/admin-purchases');
        break;
      case 9:
        this.router.navigateByUrl('admin/admin-storage');
        break;
      case 10:
        this.router.navigateByUrl('admin/document-management');
        break;
      case 11:
        this.router.navigateByUrl('admin/facility');
        break;
      case 12:
        this.router.navigateByUrl('admin/admin-products');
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
          this.router.navigate(['admin/dashboard']);
          break;
        case '2':
          this.router.navigate(['admin/worker-list']);
          break;
        case '3':
          this.router.navigate(['admin/admin-tasks']);
          break;
        case '4':
          this.router.navigate(['admin/cooperator-list']);
          break;
        case '5':
          this.router.navigate(['admin/customer-list']);
          break;
        case '6':
          this.router.navigate(['admin/admin-orders']);
          break;
        case '7':
          this.router.navigate(['admin/supplier-list']);
          break;
        case '8':
          this.router.navigate(['admin/admin-purchases']);
          break;
        case '9':
          this.router.navigate(['admin/admin-storage']);
          break;
        case '0':
          this.router.navigate(['admin/document-management']);
          break;
        case "'":
          this.router.navigate(['admin/facility']);
          break;
        case '+':
          this.router.navigate(['admin/admin-products']);
          break;
        default:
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
