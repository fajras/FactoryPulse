import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardCooperatorComponent} from '../cooperator/dashboard-cooperator/dashboard-cooperator.component';
import {DashboardSupplierComponent} from './dashboard-supplier/dashboard-supplier.component';
import {authGuard} from '../auth/guards/auth.guard';
import {SupplierOrdersComponent} from './supplier-orders/supplier-orders.component';
import {SupplierOffersComponent} from './supplier-offers/supplier-offers.component';
import {DocumentManagementComponent} from '../admin/document-management/document-management.component';

const routes: Routes = [
{ path: 'dashboard-supplier', component: DashboardSupplierComponent , canActivate: [authGuard]},
{ path: 'supplier-orders', component: SupplierOrdersComponent , canActivate: [authGuard]},
{ path: 'supplier-offers', component: SupplierOffersComponent, canActivate: [authGuard] },
{path: 'document-management', component: DocumentManagementComponent, canActivate: [authGuard]},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SupplierRoutingModule { }
