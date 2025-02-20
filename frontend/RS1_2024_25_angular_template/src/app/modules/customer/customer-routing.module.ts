import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardCooperatorComponent} from '../cooperator/dashboard-cooperator/dashboard-cooperator.component';
import {DashboardCustomerComponent} from './dashboard-customer/dashboard-customer.component';
import {CreateOrderComponent} from './create-order/create-order.component';
import {CustomerOrderListComponent} from './customer-order-list/customer-order-list.component';
import {authGuard} from '../auth/guards/auth.guard';

const routes: Routes = [

  { path: 'dashboard-customer', component: DashboardCustomerComponent , canActivate: [authGuard]},
  { path: 'create-order', component: CreateOrderComponent , canActivate: [authGuard]},
  { path: 'customer-order-list', component: CustomerOrderListComponent, canActivate: [authGuard] },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
