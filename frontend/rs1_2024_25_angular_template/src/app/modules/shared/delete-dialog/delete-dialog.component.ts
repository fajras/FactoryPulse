import {Component, Inject, OnInit} from '@angular/core';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {AudioService} from '../../../services/Audio-service/audio.service';
import {
    MAT_DIALOG_DATA,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle
} from '@angular/material/dialog';
import {MatButton} from "@angular/material/button";
import {NgClass} from "@angular/common";

@Component({
    selector: 'app-delete-dialog',
    standalone: true,
    templateUrl: './delete-dialog.component.html',
    imports: [
        MatDialogActions,
        MatButton,
        MatDialogClose,
        MatDialogTitle,
        MatDialogContent,
        NgClass
    ],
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
