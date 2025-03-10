import {Component, input, Input, signal} from '@angular/core';
import {Widget} from '../app/models/dahsboard';
import {NgComponentOutlet} from '@angular/common';
import {MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';


@Component({
  selector: 'app-widget',
  standalone: true,
  imports: [NgComponentOutlet, MatIconButton, MatIcon],
  template: `
    <div class="container mat-elevation-z3">
        <h3 class="m-0">{{data().label}}</h3>
      <button mat-icon-button class="settings" (click)="showOptions.set(true)">
        <mat-icon>settings</mat-icon>
      </button>
      <ng-container [ngComponentOutlet]="data().content" />

      @if  (showOptions()){

      }

    </div>
  `,
  styles: `
  :host{
    display: block;
    border-radius: 16px;
  }
  .container {
    position: relative;
    height: 100%;
    width: 100%;
    padding: 32px;
    box-sizing: border-box;
    border-radius: inherit;
    overflow: hidden;
    z-index: 10;
  }
.settings{
  position: absolute;
  top:20px;
  right:20px;
}
  `
})
export class WidgetComponent {
   data = input.required<Widget>();

   showOptions=signal(false);

}
