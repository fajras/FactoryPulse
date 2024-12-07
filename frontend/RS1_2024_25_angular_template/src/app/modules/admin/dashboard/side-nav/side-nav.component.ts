import { Component } from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrl: './side-nav.component.css'
})
export class SideNavComponent  {

  constructor(private router: Router) {
  }

  goToPage(  pageNumber:number) :void
  {
    switch(pageNumber)
    {
      case (1):
        this.router.navigateByUrl('/dashboard');
        break;
      case (2):
        this.router.navigateByUrl('/workers');
        break;
      case (3):
        this.router.navigateByUrl('/tasks');
        break;
      case(7):
        this.router.navigateByUrl('/suppliers');
        break;
      case (10):
        //window.location.href = "http://localhost:4200/document-management";
        this.router.navigateByUrl('/document-management');
        break;
      default:
    }
  }
}
