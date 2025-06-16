import {Component, HostListener} from '@angular/core';
import {Router} from '@angular/router';
import {LanguageService} from '../../../../services/language.service';
import {AudioService} from '../../../../services/Audio-service/audio.service';

@Component({
  selector: 'app-side-nav-supplier',
  templateUrl: './side-nav-supplier.component.html',
  styleUrl: './side-nav-supplier.component.css',
  standalone: false,
})
export class SideNavSupplierComponent {
  constructor(
    private router: Router,
    private languageService: LanguageService,
    public audioService: AudioService,
  ) {
  }

  goToPage(pageNumber: number): void {
    switch (pageNumber) {
      case 1:
        this.router.navigateByUrl('supplier/supplier-orders');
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
          this.router.navigate(['supplier/supplier-orders']);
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
