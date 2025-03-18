import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import {AudioService} from '../Audio-service/audio-service.service';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private darkModeSubject = new BehaviorSubject<boolean>(false);
  darkMode$ = this.darkModeSubject.asObservable();

  constructor(private audioService: AudioService) {
    const savedTheme = localStorage.getItem('darkMode');
    const isDark = savedTheme === 'true';
    this.darkModeSubject.next(savedTheme === 'true');
    this.applyTheme(isDark);
  }

  toggleTheme(): void {
    this.audioService.playClickAudio();
    const currentMode = this.darkModeSubject.value;
    const newMode = !currentMode;
    this.darkModeSubject.next(newMode);
    localStorage.setItem('darkMode', newMode.toString());

    this.applyTheme(newMode);
  }

  private applyTheme(isDark: boolean): void {
    if (isDark) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }

  isDarkMode(): boolean {
    return this.darkModeSubject.value;
  }
}
