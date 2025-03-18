import {Component, HostListener} from '@angular/core';
import {Router} from '@angular/router';
import {LanguageService} from '../../../../services/language.service';

@Component({
    selector: 'app-side-nav-worker',
    templateUrl: './side-nav-worker.component.html',
    styleUrl: './side-nav-worker.component.css',
    standalone: false
})
export class SideNavWorkerComponent {
  constructor(private router: Router,
              public languageService: LanguageService) {}

  goToPage(pageNumber: number): void {
    switch (pageNumber) {
      case 1:
        this.router.navigateByUrl('worker/dashboard-worker');
        break;
      case 2:
        this.router.navigateByUrl('worker/worker-tasks');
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
          this.router.navigate(['worker/dashboard-worker']);
          break;
        case '2':
          this.router.navigate(['worker/worker-tasks']);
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
