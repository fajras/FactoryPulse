import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SupplierRoutingModule } from './supplier-routing.module';
import {DashboardCustomerComponent} from '../customer/dashboard-customer/dashboard-customer.component';
import {SideNavCustomerComponent} from '../customer/dashboard-customer/side-nav-customer/side-nav-customer.component';
import {MainCustomerComponent} from '../customer/dashboard-customer/main-customer/main-customer.component';
import {DashboardSupplierComponent} from './dashboard-supplier/dashboard-supplier.component';
import {SideNavSupplierComponent} from './dashboard-supplier/side-nav-supplier/side-nav-supplier.component';
import {MainSupplierComponent} from './dashboard-supplier/main-supplier/main-supplier.component';
import { SupplierOrdersComponent } from './supplier-orders/supplier-orders.component';
import { SupplierOffersComponent } from './supplier-offers/supplier-offers.component';


@NgModule({
  declarations: [
    DashboardSupplierComponent,
    SideNavSupplierComponent,
    MainSupplierComponent,
    SupplierOrdersComponent,
    SupplierOffersComponent
  ],
  imports: [
    CommonModule,
    SupplierRoutingModule
  ]
})
export class SupplierModule { }
