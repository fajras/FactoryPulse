import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth-services/auth.service';
import { CookieService } from 'ngx-cookie-service';
import { LoginRequest } from '../../../models/login-request.model';
import { LoginResponse } from '../../../models/login-response';
import {AudioService} from '../../../services/Audio-service/audio-service.service';

// Role-specific routes mapping
const RoleRoutes: { [key: string]: string } = {
  admin: 'admin/dashboard',
  worker: 'worker/dashboard-worker',
  cooperator: 'cooperator/dashboard-cooperator',
  supplier: 'supplier/dashboard-supplier',
  customer: 'customer/dashboard-customer',
};

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css'],
    standalone: false
})
export class LoginComponent {
  model: LoginRequest;
  errorMessage = {
    email: '',
    password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    private audioService: AudioService,
    private cookieService: CookieService
  ) {
    this.model = {
      email: '',
      password: ''
    };
  }

  currentStep = 1;

  goBack() {
    if (this.currentStep > 1) {
      this.currentStep--;
    } else if (this.currentStep === 1) {
      this.router.navigate(['/landing-page']);
    }
  }

  onFormSubmit(): void {
    this.clearErrors();
    this.audioService.playSuccessAudio();
    if (!this.model.email.trim() || !this.model.password.trim()) {
      this.audioService.playErrorAudio();

      this.errorMessage.email = 'Email is required.';
      this.errorMessage.password = 'Password is required.';
      return;
    }

    this.authService.login(this.model).subscribe({
      next: (response: LoginResponse) => {
        console.log('Login response:', response);
        console.log('Role received:', response.role);
        console.log('Id:',response.id);
        console.log('Username:',response.userName);

        // Set auth cookie
        this.cookieService.set(
          'Authorization',
          `Bearer ${response.token}`,
          undefined,
          '/',
          undefined,
          true,
          'Strict'
        );

        // Set user to local storage
        this.authService.setUser({
          email: response.email,
          role: response.role,
          id:response.id,
          userName:response.userName
        });

        // Redirect to role-specific dashboard
        this.redirectToDashboard(response.role);
      },
      error: (err) => {
        this.handleLoginError(err);
      }
    });
  }

  private clearErrors(): void {
    this.errorMessage.email = '';
    this.errorMessage.password = '';
  }

  private handleLoginError(err: any): void {
    if (err.status === 400 || err.status === 401) {
      this.audioService.playErrorAudio();

      this.errorMessage.email = 'Invalid email or password.';
      this.errorMessage.password = 'Invalid email or password.';
    } else {
      this.audioService.playErrorAudio();

      this.errorMessage.email = 'An unexpected error occurred.';
      this.errorMessage.password = 'Please try again later.';
    }
  }
  private redirectToDashboard(role: string): void {
    // Split roles in case of multiple roles
    const rolesArray = role.split(',').map(r => r.trim().toLowerCase());

    // // Check if admin role exists
    if (rolesArray.includes('admin')) {
      this.router.navigateByUrl(RoleRoutes['admin']);
      return;
    }

    // Check the first matching role in RoleRoutes
    for (const userRole of rolesArray) {
      if (RoleRoutes[userRole]) {
        this.router.navigateByUrl(RoleRoutes[userRole]);
        return;
      }
    }

    // Default fallback if no roles match
    console.error('No valid role found for redirection:', rolesArray);
    this.router.navigateByUrl('/unauthorized');
  }

}
