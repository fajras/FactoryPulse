import {Component, HostListener} from '@angular/core';
import {Router} from '@angular/router';
import {LanguageService} from '../../../../services/language.service';

@Component({
  selector: 'app-side-nav-cooperator',
  templateUrl: './side-nav-cooperator.component.html',
  styleUrl: './side-nav-cooperator.component.css',
  standalone: false,
})
export class SideNavCooperatorComponent {
  constructor(private router: Router,
              public languageService: LanguageService) {
  }

  goToPage(pageNumber: number): void {
    switch (pageNumber) {
      case 1:
        this.router.navigateByUrl('cooperator/cooperator-available-orders');
        break;
      case 2:
        this.router.navigateByUrl('cooperator/cooperator-my-orders');
        break;
      case 3:
        this.router.navigateByUrl('cooperator/cooperator-document-management');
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
    return this.router.url === route;
  }

  changeLanguage(lang: string) {
    this.languageService.changeLanguage(lang);
  }
}
