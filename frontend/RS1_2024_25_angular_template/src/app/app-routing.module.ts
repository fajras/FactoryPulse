import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UnauthorizedComponent } from './modules/shared/unauthorized/unauthorized.component';
import { AuthGuard } from './auth-guards/auth-guard.service';
import { LandingPageComponent } from './modules/landing-page/landing-page/landing-page.component';
import { RegisterUserComponent } from './modules/public/register-user/register-user.component';
import { LoginComponent } from './modules/public/login/login.component';
import {DocumentManagementComponent} from './modules/admin/document-management/document-management.component';
import {DashboardWorkerComponent} from './modules/worker/dashboard-worker/dashboard-worker.component';
import {DashboardCooperatorComponent} from './modules/cooperator/dashboard-cooperator/dashboard-cooperator.component';
import {DashboardCustomerComponent} from './modules/customer/dashboard-customer/dashboard-customer.component';
import {DashboardSupplierComponent} from './modules/supplier/dashboard-supplier/dashboard-supplier.component';
import {CreateOrderComponent} from './modules/customer/create-order/create-order.component';
import {CustomerOrderListComponent} from './modules/customer/customer-order-list/customer-order-list.component';
import {CooperatorAvailableOrdersComponent} from './modules/cooperator/cooperator-available-orders/cooperator-available-orders.component';
import {CooperatorMyOrdersComponent} from './modules/cooperator/cooperator-my-orders/cooperator-my-orders.component';
import {WorkerTasksComponent} from './modules/worker/worker-tasks/worker-tasks.component';
import {SupplierOrdersComponent} from './modules/supplier/supplier-orders/supplier-orders.component';
import {SupplierOffersComponent} from './modules/supplier/supplier-offers/supplier-offers.component';
import  {CooperatorModule} from './modules/cooperator/cooperator.module';
import {
  CooperatorDocumentManagementComponent
} from './modules/cooperator/cooperator-document-management/cooperator-document-management.component';
import {authGuard} from './modules/auth/guards/auth.guard';
import {AdminProductAddComponent} from './modules/admin/admin-product-add/admin-product-add.component';
import {AdminProductsComponent} from './modules/admin/admin-products/admin-products.component';

const routes: Routes = [
  { path: '', redirectTo: '/landing-page', pathMatch: 'full' }, // Default ruta
  { path: 'landing-page', component: LandingPageComponent },
  { path: 'register', component: RegisterUserComponent },
  { path: 'login', component: LoginComponent },
  { path: 'unauthorized', component: UnauthorizedComponent },



  // Lazy loading za admin module
  {
    path: 'admin',
    canActivate: [AuthGuard],
    data: { roles: ['Admin'] },
    loadChildren: () =>
      import('./modules/admin/admin.module').then((m) => m.AdminModule),
  },

  {
    path: 'cooperator',
    canActivate: [AuthGuard],
    data: { roles: ['Cooperator'] },
    loadChildren: () =>
      import('./modules/cooperator/cooperator.module').then((m) => m.CooperatorModule),
  },

  {
    path: 'customer',
    canActivate: [AuthGuard],
    data: { roles: ['Customer'] },
    loadChildren: () =>
      import('./modules/customer/customer.module').then((m) => m.CustomerModule),
  },

  {
    path: 'supplier',
    canActivate: [AuthGuard],
    data: { roles: ['Supplier'] },
    loadChildren: () =>
      import('./modules/supplier/supplier.module').then((m) => m.SupplierModule),
  },
  {
    path: 'worker',
    canActivate: [AuthGuard],
    data: { roles: ['Worker'] },
    loadChildren: () =>
      import('./modules/worker/worker.module').then((m) => m.WorkerModule),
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
