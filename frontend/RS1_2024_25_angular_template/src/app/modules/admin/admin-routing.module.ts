import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {DashboardComponent} from './dashboard/dashboard.component';
import {FacilityAddComponent} from './facility-add/facility-add.component';
import {FacilityListComponent} from './facility/facility.component';
import {DocumentManagementComponent} from './document-management/document-management.component';
import {AdminTasksComponent} from './admin-tasks/admin-tasks.component';
import {WorkerListComponent} from './worker-list/worker-list.component';
import {authGuard} from '../auth/guards/auth.guard';
import {CooperatorListComponent} from './cooperator-list/cooperator-list.component';
import {CooperatorEditComponent} from './cooperator-edit/cooperator-edit.component';
import {CustomerListComponent} from './customer-list/customer-list.component';
import {CustomerEditComponent} from './customer-edit/customer-edit.component';
import {AdminOrdersComponent} from './admin-orders/admin-orders.component';
import {SupplierListComponent} from './supplier-list/supplier-list.component';
import {SupplierEditComponent} from './supplier-edit/supplier-edit.component';
import {AdminPurchasesComponent} from './admin-purchases/admin-purchases.component';
import {AdminStorageComponent} from './admin-storage/admin-storage.component';
import {DocumentEditComponent} from './document-edit/document-edit.component';
import {AdminProductsComponent} from './admin-products/admin-products.component';
import {AdminProductAddComponent} from './admin-product-add/admin-product-add.component';
import {PurchaseAddComponent} from './purchase-add/purchase-add.component';

const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
    data: {animation: 'dashboardPage'},
  },
  {
    path: 'facility-list',
    component: FacilityListComponent,
    canActivate: [authGuard],
    data: {animation: 'facility-listPage'},
  },
  {
    path: 'add-facility',
    component: FacilityAddComponent,
    canActivate: [authGuard],
    data: {animation: 'add-facilityPage'},
  },
  {
    path: 'worker-list',
    component: WorkerListComponent,
    canActivate: [authGuard],
    data: {animation: 'worker-listPage'},
  },
  {
    path: 'cooperator-list',
    component: CooperatorListComponent,
    canActivate: [authGuard],
    data: {animation: 'cooperator-listPage'},
  },
  {
    path: 'cooperator-edit/:id',
    component: CooperatorEditComponent,
    canActivate: [authGuard],
    data: {animation: 'cooperator-editPage'},
  },
  {
    path: 'customer-list',
    component: CustomerListComponent,
    canActivate: [authGuard],
    data: {animation: 'customer-listyPage'},
  },
  {
    path: 'customer-edit/:id',
    component: CustomerEditComponent,
    canActivate: [authGuard],
    data: {animation: 'customer-ediPage'},
  },
  {
    path: 'admin-orders',
    component: AdminOrdersComponent,
    canActivate: [authGuard],
    data: {animation: 'admin-ordersPage'},
  },
  {
    path: 'supplier-list',
    component: SupplierListComponent,
    canActivate: [authGuard],
    data: {animation: 'supplier-listPage'},
  },
  {
    path: 'supplier-edit/:id',
    component: SupplierEditComponent,
    canActivate: [authGuard],
    data: {animation: 'supplier-editPage'},
  },
  {
    path: 'admin-purchases',
    component: AdminPurchasesComponent,
    canActivate: [authGuard],
    data: {animation: 'admin-purchasesyPage'},
  },
  {
    path: 'admin-storage',
    component: AdminStorageComponent,
    canActivate: [authGuard],
    data: {animation: 'admin-storagePage'},
  },
  {
    path: 'document-management',
    component: DocumentManagementComponent,
    canActivate: [authGuard],
    data: {animation: 'document-managementPage'},
  },
  {
    path: 'facility',
    component: FacilityListComponent,
    canActivate: [authGuard],
    data: {animation: 'facilityPage'},
  },
  {
    path: 'facility-add',
    component: FacilityAddComponent,
    canActivate: [authGuard],
    data: {animation: 'facility-addPage'},
  },
  {
    path: 'document-edit/:id',
    component: DocumentEditComponent,
    canActivate: [authGuard],
    data: {animation: 'document-editPage'},
  },
  {
    path: 'admin-tasks',
    component: AdminTasksComponent,
    canActivate: [authGuard],
    data: {animation: 'admin-tasksPage'},
  },
  {
    path: 'admin-products',
    component: AdminProductsComponent,
    canActivate: [authGuard],
    data: {animation: 'admin-productsPage'},
  },
  {
    path: 'admin-products-add',
    component: AdminProductAddComponent,
    canActivate: [authGuard],
    data: {animation: 'admin-products-addPage'},
  },
  {
    path: 'purchase-add',
    component: PurchaseAddComponent,
    canActivate: [authGuard],
    data: {animation: 'purchase-addPage'},
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {
}
