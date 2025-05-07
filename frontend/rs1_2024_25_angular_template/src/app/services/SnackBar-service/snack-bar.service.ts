import {Injectable} from '@angular/core';
import {MatSnackBar} from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {
  constructor(private snackBar: MatSnackBar) {
  }

  openSnackBar(message: string, action: string, duration: number) {
    this.snackBar.open(message, action, {
      duration: duration, // Snackbar će trajati 3 sekunde
      verticalPosition: 'top', // Može biti 'top' ili 'bottom'
      horizontalPosition: 'left', // Može biti 'start', 'center', 'end', ili 'left'/'right'
      panelClass: ['mat-snack-bar-container'],
    });
  }

}
