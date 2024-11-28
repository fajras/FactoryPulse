import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import {DashboardCooperatorComponent} from '../cooperator/dashboard-cooperator/dashboard-cooperator.component';
import {
  SideNavCooperatorComponent
} from '../cooperator/dashboard-cooperator/side-nav-cooperator/side-nav-cooperator.component';
import {MainCooperatorComponent} from '../cooperator/dashboard-cooperator/main-cooperator/main-cooperator.component';
import {DashboardCustomerComponent} from './dashboard-customer/dashboard-customer.component';
import {SideNavCustomerComponent} from './dashboard-customer/side-nav-customer/side-nav-customer.component';
import {MainCustomerComponent} from './dashboard-customer/main-customer/main-customer.component';


@NgModule({
  declarations: [
    DashboardCustomerComponent,
    SideNavCustomerComponent,
    MainCustomerComponent
  ],
  imports: [
    CommonModule,
    CustomerRoutingModule
  ]
})
export class CustomerModule { }
