import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth-services/auth.service';
import { CookieService } from 'ngx-cookie-service';
import { LoginRequest } from '../../../models/login-request.model';
import { LoginResponse } from '../../../models/login-response';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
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

    this.authService.login(this.model).subscribe({
      next: (response: LoginResponse) => {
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
          role: response.role
        });

        // Redirect to dashboard
        this.router.navigateByUrl('/dashboard');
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
      this.errorMessage.email = 'Invalid email or password.';
      this.errorMessage.password = 'Invalid email or password.';
    } else {
      this.errorMessage.email = 'An unexpected error occurred.';
      this.errorMessage.password = 'Please try again later.';
    }
  }
}
