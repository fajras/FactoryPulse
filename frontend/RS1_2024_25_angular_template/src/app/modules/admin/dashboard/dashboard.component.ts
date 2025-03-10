import {Component, inject, OnInit} from '@angular/core';
import {User} from '../../../models/user.model';
import {AuthService} from '../../../services/auth-services/auth.service';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {AudioService} from '../../../services/Audio-service/audio-service.service';
import {DashboardService} from '../../../services/dashboard.service';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.css',
    standalone: false,
    providers:[DashboardService]
})
export class DashboardComponent implements OnInit {
  user?: User;
store=inject(DashboardService);
  constructor(private authService: AuthService, private router: Router, private http: HttpClient,
              private audioService: AudioService

              ) {

  }
  currentStep=1;

  goBack() {
    if(this.currentStep == 1)
    {
      this.router.navigate(['/landing-page']);
    }
  }
  ngOnInit(): void {
    this.authService.user()
      .subscribe({
        next: (response => {
          this.user = response;
        })
      });
    this.user = this.authService.getuser();
  }

  onLogout(): void {
    this.audioService.playClickAudio();
    this.authService.logout();
    this.router.navigateByUrl('/');
  }


}
