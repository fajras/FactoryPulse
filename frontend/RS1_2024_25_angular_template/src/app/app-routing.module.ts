import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UnauthorizedComponent } from './modules/shared/unauthorized/unauthorized.component';
import { LandingPageComponent } from './modules/landing-page/landing-page/landing-page.component';
import { RegisterUserComponent } from './modules/public/register-user/register-user.component';
import { LoginComponent } from './modules/public/login/login.component';
import { authGuard } from './modules/auth/guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: '/landing-page', pathMatch: 'full' },
  { path: 'landing-page', component: LandingPageComponent },
  { path: 'register', component: RegisterUserComponent },
  { path: 'login', component: LoginComponent },
  { path: 'unauthorized', component: UnauthorizedComponent },

  {
    path: 'admin',
    data: { roles: ['Admin'] },
    loadChildren: () =>
      import('./modules/admin/admin.module').then((m) => m.AdminModule),
  },

  {
    path: 'cooperator',
    canActivate: [authGuard],
    data: { roles: ['Cooperator'] },
    loadChildren: () =>
      import('./modules/cooperator/cooperator.module').then(
        (m) => m.CooperatorModule
      ),
  },

  {
    path: 'customer',
    canActivate: [authGuard],
    data: { roles: ['Customer'] },
    loadChildren: () =>
      import('./modules/customer/customer.module').then(
        (m) => m.CustomerModule
      ),
  },

  {
    path: 'supplier',
    canActivate: [authGuard],
    data: { roles: ['Supplier'] },
    loadChildren: () =>
      import('./modules/supplier/supplier.module').then(
        (m) => m.SupplierModule
      ),
  },
  {
    path: 'worker',
    canActivate: [authGuard],
    data: { roles: ['Worker'] },
    loadChildren: () =>
      import('./modules/worker/worker.module').then((m) => m.WorkerModule),
  },

  {
    path: 'public',
    loadChildren: () =>
      import('./modules/public/public.module').then((m) => m.PublicModule),
  },

  {
    path: 'auth',
    loadChildren: () =>
      import('./modules/auth/auth.module').then((m) => m.AuthModule),
  },

  { path: '**', redirectTo: '/landing-page', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
