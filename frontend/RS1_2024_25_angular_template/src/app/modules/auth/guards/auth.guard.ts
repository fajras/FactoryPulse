import { CanActivateFn, Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { AuthService } from '../../../services/auth-services/auth.service';
import { inject } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

export const authGuard: CanActivateFn = (route, state) => {
  const cookieService = inject(CookieService);
  const authService = inject(AuthService);
  const router = inject(Router);

  // Retrieve the token from cookies
  let token = cookieService.get('Authorization');

  // Retrieve the user from AuthService
  const user = authService.getuser();

  // If there's no token or user, redirect to login
  if (!token || !user) {
    authService.logout();
    return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
  }

  try {
    token = token.replace('Bearer ', '');
    const decodedToken: any = jwtDecode(token);

    // Check if the token has expired
    const expirationDate = decodedToken.exp * 1000;
    const currentTime = new Date().getTime();

    if (expirationDate < currentTime) {
      authService.logout();
      return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
    }

    // Check if the user has an administrator role
    if (user.role.includes('Admin')) {
      return true; // ✅ Access granted
    }

    // If the user lacks the required role, redirect to the Unauthorized page
    return router.createUrlTree(['/unauthorized']);
  } catch (error) {
    console.error('Error decoding JWT token:', error);
    authService.logout();
    return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
  }
};
