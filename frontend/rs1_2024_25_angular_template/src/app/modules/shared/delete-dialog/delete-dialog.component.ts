import {Component, Inject, OnInit} from '@angular/core';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {AudioService} from '../../../services/Audio-service/audio.service';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';

@Component({
  selector: 'app-delete-dialog',
  standalone: false,
  templateUrl: './delete-dialog.component.html',
  styleUrl: './delete-dialog.component.css'
})
export class DeleteDialogComponent implements OnInit {
  isDarkMode: boolean = false;

  ngOnInit() {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
    });
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: {
                Title: string,
                Description: string,
                darkMode: boolean
              }, public themeService: ThemeService,
              public audioService: AudioService) {
    this.isDarkMode = data.darkMode
  }
}
