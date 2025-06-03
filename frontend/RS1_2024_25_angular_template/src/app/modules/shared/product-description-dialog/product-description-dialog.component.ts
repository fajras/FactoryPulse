import {Component, Inject, OnInit} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle
} from '@angular/material/dialog';
import {CarouselModule, OwlOptions} from 'ngx-owl-carousel-o';
import {NgClass, NgForOf} from '@angular/common';
import {MatButton} from '@angular/material/button';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {AudioService} from '../../../services/Audio-service/audio.service';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-product-description-dialog',
  templateUrl: './product-description-dialog.component.html',
  imports: [
    MatDialogActions,
    CarouselModule,
    MatDialogContent,
    MatDialogTitle,
    NgForOf,
    MatButton,
    MatDialogClose,
    NgClass,
    TranslatePipe
  ],
  styleUrls: ['./product-description-dialog.component.css']
})
export class ProductDescriptionDialogComponent implements OnInit {
  images: any[];
  isDarkMode: boolean = false;

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
    });
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: {
                images: any[], productName: string,
                productDescription: string, darkMode: boolean
              },
              public themeService: ThemeService,
              public audioService: AudioService) {
    this.images = data.images;
    this.isDarkMode = data.darkMode;
  }

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    navText: ['<<', '>>'],
    responsive: {
      0: {items: 1},
      600: {items: 2},
      1000: {items: 3}
    },
    nav: true
  };
}
