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
import {SupplierListComponent} from './modules/admin/supplier-list/supplier-list.component';
import {SupplierEditComponent} from './modules/admin/supplier-edit/supplier-edit.component';
import {CooperatorListComponent} from './modules/admin/cooperator-list/cooperator-list.component';
import {CooperatorEditComponent} from './modules/admin/cooperator-edit/cooperator-edit.component';
import {CustomerEditComponent} from './modules/admin/customer-edit/customer-edit.component';
import {CustomerListComponent} from './modules/admin/customer-list/customer-list.component';
import {WorkerListComponent} from './modules/admin/worker-list/worker-list.component';
import {WorkerEditComponent} from './modules/admin/worker-edit/worker-edit.component';
import {CreateOrderComponent} from './modules/customer/create-order/create-order.component';
import {CustomerOrderListComponent} from './modules/customer/customer-order-list/customer-order-list.component';
import {FacilityListComponent} from './modules/admin/facility/facility.component';
import {MachineAddComponent} from './modules/admin/machine-add/machine-add.component';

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
  { path: 'dashboard-supplier', component: DashboardSupplierComponent },

  { path: 'supplier-list', component: SupplierListComponent },
  { path: 'supplier-edit/:id', component: SupplierEditComponent },
  { path: 'cooperator-list', component: CooperatorListComponent },
  { path: 'cooperator-edit/:id', component: CooperatorEditComponent },

  { path: 'customer-list', component: CustomerListComponent },
  { path: 'customer-edit/:id', component: CustomerEditComponent },


  { path: 'worker-list', component: WorkerListComponent },
  { path: 'worker-edit/:id', component: WorkerEditComponent },
  { path: 'facility', component: FacilityListComponent },
  { path: 'dashboard-customer', component: DashboardCustomerComponent },
  { path: 'create-order', component: CreateOrderComponent },
  { path: 'customer-order-list', component: CustomerOrderListComponent },
  { path: 'machine-add', component: MachineAddComponent },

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
