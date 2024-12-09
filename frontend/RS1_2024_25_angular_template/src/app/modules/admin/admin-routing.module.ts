import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminErrorPageComponent } from './admin-error-page/admin-error-page.component';

import { SupplierEditComponent } from './supplier-management/supplier-edit/supplier-edit.component';
import { SupplierListComponent } from './supplier-management/supplier-list/supplier-list.component';

import { CustomerEditComponent } from './customer-management/customer-edit/customer-edit.component';
import { CustomerListComponent } from './customer-management/customer-list/customer-list.component';

import { CooperatorEditComponent } from './cooperator-management/cooperator-edit/cooperator-edit.component';
import { CooperatorListComponent } from './cooperator-management/cooperator-list/cooperator-list.component';

import { UserEditComponent } from './user-management/user-edit/user-edit.component';
import { UserListComponent } from './user-management/user-list/user-list.component';
import {DocumentManagementComponent} from './document-management/document-management.component';

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },

      // Routes for User Management
      { path: 'users', component: UserListComponent },
      { path: 'users/edit/:id', component: UserEditComponent },

      // Routes for Supplier Management
      { path: 'suppliers', component: SupplierListComponent },
      { path: 'suppliers/edit/:id', component: SupplierEditComponent },

      // Routes for Customer Management
      { path: 'customers', component: CustomerListComponent },
      { path: 'customers/edit/:id', component: CustomerEditComponent },

      // Routes for Cooperator Management
      { path: 'cooperators', component: CooperatorListComponent },
      { path: 'cooperators/edit/:id', component: CooperatorEditComponent },

      {path:'document-management', component: DocumentManagementComponent },

      // Error Page for non-existing routes
      { path: '**', component: AdminErrorPageComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
