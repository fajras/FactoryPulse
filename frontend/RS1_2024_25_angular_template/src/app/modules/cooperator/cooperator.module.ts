import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CooperatorRoutingModule } from './cooperator-routing.module';
import {DashboardCooperatorComponent} from './dashboard-cooperator/dashboard-cooperator.component';
import {SideNavCooperatorComponent} from './dashboard-cooperator/side-nav-cooperator/side-nav-cooperator.component';
import {MainCooperatorComponent} from './dashboard-cooperator/main-cooperator/main-cooperator.component';
import { CooperatorAvailableOrdersComponent } from './cooperator-available-orders/cooperator-available-orders.component';
import { CooperatorMyOrdersComponent } from './cooperator-my-orders/cooperator-my-orders.component';
import { CooperatorDocumentManagementComponent } from './cooperator-document-management/cooperator-document-management.component';
import {AdminModule} from '../admin/admin.module';
import {FormsModule} from '@angular/forms';


@NgModule({
  declarations: [
    DashboardCooperatorComponent,
    SideNavCooperatorComponent,
    MainCooperatorComponent,
    CooperatorAvailableOrdersComponent,
    CooperatorMyOrdersComponent,
    CooperatorDocumentManagementComponent
  ],
  imports: [
    CommonModule,
    CooperatorRoutingModule,
    AdminModule,
    FormsModule,

  ]
})
export class CooperatorModule { }
