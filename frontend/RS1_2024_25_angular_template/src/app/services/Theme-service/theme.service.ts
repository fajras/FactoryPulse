import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private darkModeSubject = new BehaviorSubject<boolean>(false);
  darkMode$ = this.darkModeSubject.asObservable();

  constructor() {
    const savedTheme = localStorage.getItem('darkMode');
    this.darkModeSubject.next(savedTheme === 'true');
  }

  toggleTheme(): void {
    this.playClickAudio();
    const currentMode = this.darkModeSubject.value;
    const newMode = !currentMode;
    this.darkModeSubject.next(newMode);
    localStorage.setItem('darkMode', newMode.toString());
  }

  isDarkMode(): boolean {
    return this.darkModeSubject.value;
  }

  playClickAudio()
  {
    const audio=new Audio('../assets/Audio/click.mp3');
    audio.play();
  }
}
