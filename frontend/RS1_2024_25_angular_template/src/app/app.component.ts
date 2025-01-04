import {Component} from '@angular/core';
import {ThemeService} from './services/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'RS1 - 2024-25 - template 1 ';
  isDarkMode = false;
  constructor(public themeService: ThemeService)
  {

  }
  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode) => {
      this.isDarkMode = mode;
    });
  }
}
