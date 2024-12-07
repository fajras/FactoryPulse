import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UnauthorizedComponent } from './modules/shared/unauthorized/unauthorized.component';
import { AuthGuard } from './auth-guards/auth-guard.service';
import { LandingPageComponent } from './modules/landing-page/landing-page/landing-page.component';
import { RegisterUserComponent } from './modules/public/register-user/register-user.component';
import { LoginComponent } from './modules/public/login/login.component';
import { DashboardComponent } from './modules/admin/dashboard/dashboard.component';
import {DocumentManagementComponent} from './modules/public/document-management/document-management.component';
import {DashboardWorkerComponent} from './modules/worker/dashboard-worker/dashboard-worker.component';
import {DashboardCooperatorComponent} from './modules/cooperator/dashboard-cooperator/dashboard-cooperator.component';
import {DashboardCustomerComponent} from './modules/customer/dashboard-customer/dashboard-customer.component';
import {DashboardSupplierComponent} from './modules/supplier/dashboard-supplier/dashboard-supplier.component';

const routes: Routes = [
  { path: '', redirectTo: '/landing-page', pathMatch: 'full' }, // Default ruta
  { path: 'landing-page', component: LandingPageComponent },
  { path: 'register', component: RegisterUserComponent },
  { path: 'login', component: LoginComponent },
  { path: 'unauthorized', component: UnauthorizedComponent },
  { path: 'document-management', component: DocumentManagementComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'dashboard-worker', component: DashboardWorkerComponent },
  { path: 'dashboard-cooperator', component: DashboardCooperatorComponent },
  { path: 'dashboard-customer', component: DashboardCustomerComponent },
  { path: 'dashboard-supplier', component: DashboardSupplierComponent },


  // Lazy loading za admin module
  {
    path: 'admin',
    canActivate: [AuthGuard],
    data: { isAdmin: true },
    loadChildren: () =>
      import('./modules/admin/admin.module').then((m) => m.AdminModule),
  },

  // Lazy loading za pojedinačne admin submodule
  {
    path: 'admin/users',
    loadChildren: () =>
      import('./modules/admin/user-management/user-management.module').then(
        (m) => m.UserManagementModule
      ),
  },
  {
    path: 'admin/suppliers',
    loadChildren: () =>
      import(
        './modules/admin/supplier-management/supplier-management.module'
        ).then((m) => m.SupplierManagementModule),
  },
  {
    path: 'admin/customers',
    loadChildren: () =>
      import(
        './modules/admin/customer-management/customer-management.module'
        ).then((m) => m.CustomerManagementModule),
  },
  {
    path: 'admin/cooperators',
    loadChildren: () =>
      import(
        './modules/admin/cooperator-management/cooperator-management.module'
        ).then((m) => m.CooperatorManagementModule),
  },

  // Public module lazy loading
  {
    path: 'public',
    loadChildren: () =>
      import('./modules/public/public.module').then((m) => m.PublicModule),
  },

  // Auth module lazy loading
  {
    path: 'auth',
    loadChildren: () =>
      import('./modules/auth/auth.module').then((m) => m.AuthModule),
  },

  // Catch-all wildcard ruta
  { path: '**', redirectTo: '/landing-page', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
