import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { SideNavCooperatorComponent } from '../cooperator/dashboard-cooperator/side-nav-cooperator/side-nav-cooperator.component';
import { MainCooperatorComponent } from '../cooperator/dashboard-cooperator/main-cooperator/main-cooperator.component';
import { SideNavCustomerComponent } from './dashboard-customer/side-nav-customer/side-nav-customer.component';
import { MainCustomerComponent } from './dashboard-customer/main-customer/main-customer.component';
import { CreateOrderComponent } from './create-order/create-order.component';
import { CustomerOrderListComponent } from './customer-order-list/customer-order-list.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    SideNavCustomerComponent,
    MainCustomerComponent,
    CreateOrderComponent,
    CustomerOrderListComponent,
  ],
  imports: [CommonModule, CustomerRoutingModule, FormsModule],
})
export class CustomerModule {}
