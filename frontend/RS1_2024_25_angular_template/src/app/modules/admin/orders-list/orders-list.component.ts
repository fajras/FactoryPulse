import { Component } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {AuthService} from '../../../services/auth-services/auth.service';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {AudioService} from '../../../services/Audio-service/audio-service.service';
import {ProductService} from '../../../endpoints/product-endpoints/product.service';
import {User} from '../../../models/user.model';


@Component({
  selector: 'app-orders-list',
  standalone: false,
  templateUrl: './orders-list.component.html',
  styleUrl: './orders-list.component.css'
})
export class OrdersListComponent implements OnInit {
user?: User;
isDarkMode: boolean = false;
currentStep = 1;

constructor(
  private http: HttpClient,
  private authService: AuthService,
  private router: Router,
  private toastr: ToastrService,
  public themeService: ThemeService,
  public audioService: AudioService,
  private productService: ProductService )
{

}
ngOnInit() {
  this.themeService.darkMode$.subscribe((mode : boolean) => {
    this.isDarkMode = mode;
  });

  this.authService.user().subscribe({
    next: (response) => {
      this.user = response;
    },
  });
  this.user = this.authService.getuser();
}

  goBack(): void {
    if (this.currentStep === 1) {
      this.audioService.playClickAudio();
      this.router.navigate(['/landing-page']);
    }
  }
}
