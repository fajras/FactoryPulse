import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {UnauthorizedComponent} from './modules/shared/unauthorized/unauthorized.component';
import {AuthGuard} from './auth-guards/auth-guard.service';
//import {LandingPageComponent} from './modules/landing-page/landing-page/landing-page.component';
import {RegisterUserComponent} from './modules/auth/register-user/register-user.component';
import {LoginComponent} from './modules/auth/login/login.component';

const routes: Routes = [

  //{ path: '', component: LandingPageComponent },
  { path: 'register', component: RegisterUserComponent },
  { path: 'login', component: LoginComponent },
  {path: 'unauthorized', component: UnauthorizedComponent},
  {
    path: 'admin',
    canActivate: [AuthGuard],
    data: {isAdmin: true},
    loadChildren: () => import('./modules/admin/admin.module').then(m => m.AdminModule)  // Lazy load  modula
  },
  { path: 'admin/users',
    loadChildren: () => import('./modules/admin/user-management/user-management.module').then(m => m.UserManagementModule) },
  { path: 'admin/suppliers',
    loadChildren: () => import('./modules/admin/supplier-management/supplier-management.module').then(m => m.SupplierManagementModule) },
  { path: 'admin/customers',
    loadChildren: () => import('./modules/admin/customer-management/customer-management.module').then(m => m.CustomerManagementModule) },
  { path: 'admin/cooperators',
    loadChildren: () => import('./modules/admin/cooperator-management/cooperator-management.module').then(m => m.CooperatorManagementModule) },
  {
    path: 'public',
    loadChildren: () => import('./modules/public/public.module').then(m => m.PublicModule)
  },
  {
    path: 'auth',
    loadChildren: () => import('./modules/auth/auth.module').then(m => m.AuthModule)
  },
  {path: '**', redirectTo: 'public', pathMatch: 'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

