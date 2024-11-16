import {Component} from '@angular/core';
import {Router} from '@angular/router';
import {AuthLoginEndpointService} from '../../../endpoints/auth-endpoints/auth-login-endpoint.service';
import {LoginRequest} from '../../../models/login-request.model';
import { HttpClient } from '@angular/common/http';
import {AuthService} from '../../../services/auth-services/auth.service';
import {CookieService} from 'ngx-cookie-service';
import {LoginResponse} from '../../../models/login-response';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  model:LoginRequest;

  constructor(private authService:AuthService,private router:Router,private cookieService:CookieService) {
    this.model={
      email:'',
      password:''
    };
  }

  onFormSubmit():void{
    this.authService.login(this.model)
      .subscribe({
        next:(response:LoginResponse)=>{
          //set auth cookie
          this.cookieService.set('Authorization',`Bearer ${response.token}`,
            undefined,'/',undefined,true,'Strict');

          //set user to local storage
          this.authService.setUser({
            email:response.email,
            role:response.role
          });

          //redirect to home
          this.router.navigateByUrl('/dashboard');
        }
      });
  }
}
