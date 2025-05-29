import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminErrorPageComponent } from './admin-error-page/admin-error-page.component';
import { FacilityAddComponent } from './facility-add/facility-add.component';
import { FacilityListComponent } from './facility/facility.component';
import { DocumentManagementComponent } from './document-management/document-management.component';
import { AdminTasksComponent } from './admin-tasks/admin-tasks.component';
import { WorkerListComponent } from './worker-list/worker-list.component';
import { authGuard } from '../auth/guards/auth.guard';
import { CooperatorListComponent } from './cooperator-list/cooperator-list.component';
import { CooperatorEditComponent } from './cooperator-edit/cooperator-edit.component';
import { CustomerListComponent } from './customer-list/customer-list.component';
import { CustomerEditComponent } from './customer-edit/customer-edit.component';
import { AdminOrdersComponent } from './admin-orders/admin-orders.component';
import { SupplierListComponent } from './supplier-list/supplier-list.component';
import { SupplierEditComponent } from './supplier-edit/supplier-edit.component';
import { AdminPurchasesComponent } from './admin-purchases/admin-purchases.component';
import { AdminStorageComponent } from './admin-storage/admin-storage.component';
import { DocumentEditComponent } from './document-edit/document-edit.component';
import { AdminProductsComponent } from './admin-products/admin-products.component';
import { AdminProductAddComponent } from './admin-product-add/admin-product-add.component';
import { PurchaseAddComponent } from './purchase-add/purchase-add.component';

const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
  },
  {
    path: 'facility-list',
    component: FacilityListComponent,
    canActivate: [authGuard],
  },
  {
    path: 'add-facility',
    component: FacilityAddComponent,
    canActivate: [authGuard],
  },
  {
    path: 'worker-list',
    component: WorkerListComponent,
    canActivate: [authGuard],
  },
  {
    path: 'cooperator-list',
    component: CooperatorListComponent,
    canActivate: [authGuard],
  },
  {
    path: 'cooperator-edit/:id',
    component: CooperatorEditComponent,
    canActivate: [authGuard],
  },
  {
    path: 'customer-list',
    component: CustomerListComponent,
    canActivate: [authGuard],
  },
  {
    path: 'customer-edit/:id',
    component: CustomerEditComponent,
    canActivate: [authGuard],
  },
  {
    path: 'admin-orders',
    component: AdminOrdersComponent,
    canActivate: [authGuard],
  },
  {
    path: 'supplier-list',
    component: SupplierListComponent,
    canActivate: [authGuard],
  },
  {
    path: 'supplier-edit/:id',
    component: SupplierEditComponent,
    canActivate: [authGuard],
  },
  {
    path: 'admin-purchases',
    component: AdminPurchasesComponent,
    canActivate: [authGuard],
  },
  {
    path: 'admin-storage',
    component: AdminStorageComponent,
    canActivate: [authGuard],
  },
  {
    path: 'document-management',
    component: DocumentManagementComponent,
    canActivate: [authGuard],
  },
  {
    path: 'facility',
    component: FacilityListComponent,
    canActivate: [authGuard],
  },
  {
    path: 'facility-add',
    component: FacilityAddComponent,
    canActivate: [authGuard],
  },
  {
    path: 'document-edit/:id',
    component: DocumentEditComponent,
    canActivate: [authGuard],
  },
  {
    path: 'admin-tasks',
    component: AdminTasksComponent,
    canActivate: [authGuard],
  },
  {
    path: 'admin-products',
    component: AdminProductsComponent,
    canActivate: [authGuard],
  },
  {
    path: 'admin-products-add',
    component: AdminProductAddComponent,
    canActivate: [authGuard],
  },
  {
    path: 'purchase-add',
    component: PurchaseAddComponent,
    canActivate: [authGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
