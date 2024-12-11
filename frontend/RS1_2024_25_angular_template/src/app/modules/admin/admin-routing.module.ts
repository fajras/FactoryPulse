import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminErrorPageComponent } from './admin-error-page/admin-error-page.component';

import { SupplierEditComponent } from './supplier-edit/supplier-edit.component';
import { SupplierListComponent } from './supplier-list/supplier-list.component';


import { UserEditComponent } from './user-management/user-edit/user-edit.component';
import { UserListComponent } from './user-management/user-list/user-list.component';
import {CooperatorListComponent} from './cooperator-list/cooperator-list.component';
import {CooperatorEditComponent} from './cooperator-edit/cooperator-edit.component';
import {CustomerListComponent} from './customer-list/customer-list.component';
import {CustomerEditComponent} from './customer-edit/customer-edit.component';
import {WorkerListComponent} from './worker-list/worker-list.component';
import {WorkerEditComponent} from './worker-edit/worker-edit.component';
import {FacilityListComponent} from './facility/facility.component';
import {MachineAddComponent} from './machine-add/machine-add.component';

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

      { path: 'supplier-list', component: SupplierListComponent },
      { path: 'supplier-edit/:id', component: SupplierEditComponent },

      // Routes for Customer Management
      { path: 'customer-list', component: CustomerListComponent },
      { path: 'customer-edit/:id', component: CustomerEditComponent },

      // Routes for Cooperator Management
      { path: 'cooperator-list', component: CooperatorListComponent },
      { path: 'cooperator-edit/:id', component: CooperatorEditComponent },


      { path: 'worker-list', component: WorkerListComponent },
      { path: 'worker-edit/:id', component: WorkerEditComponent },
      { path: 'facility', component: FacilityListComponent },

      { path: 'machine-add', component: MachineAddComponent },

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
