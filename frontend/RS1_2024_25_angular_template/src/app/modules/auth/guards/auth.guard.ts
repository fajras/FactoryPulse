import {CanActivateFn, Router} from '@angular/router';
import {CookieService} from 'ngx-cookie-service';
import {AuthService} from '../../../services/auth-services/auth.service';
import {inject} from '@angular/core';
import {jwtDecode} from 'jwt-decode';


export const authGuard: CanActivateFn = (route, state) => {
  const cookieService = inject(CookieService);

  const authService = inject(AuthService);

  const router = inject(Router);

  const user = authService.getuser();
  //check for the JWT token

  let token = cookieService.get('Authorization');

  if (token && user) {
    token = token.replace('Bearer ', '');
    const decodedToken: any = jwtDecode(token);


    //check if token has expired
    const expirationDate = decodedToken.exp * 1000;
    const currentTime = new Date().getTime();

    if (expirationDate < currentTime) {
      authService.logout();
      return router.createUrlTree(['/login'], {queryParams: {returnUrl: state.url}});
    } else {
      //token is still valid
      if (user.role.includes('Admin')) {
        return true;
      } else {
        alert('Unauthorized');
        return false;
      }

    }
  } else {
    //logout
    authService.logout();
    return router.createUrlTree(['/login'], {queryParams: {returnUrl: state.url}});
  }
}
