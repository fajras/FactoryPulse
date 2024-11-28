import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WorkerRoutingModule } from './worker-routing.module';
import {DashboardSupplierComponent} from '../supplier/dashboard-supplier/dashboard-supplier.component';
import {SideNavSupplierComponent} from '../supplier/dashboard-supplier/side-nav-supplier/side-nav-supplier.component';
import {MainSupplierComponent} from '../supplier/dashboard-supplier/main-supplier/main-supplier.component';
import {DashboardWorkerComponent} from './dashboard-worker/dashboard-worker.component';
import {SideNavWorkerComponent} from './dashboard-worker/side-nav-worker/side-nav-worker.component';
import {MainWorkerComponent} from './dashboard-worker/main-worker/main-worker.component';


@NgModule({
  declarations: [
    DashboardWorkerComponent,
    SideNavWorkerComponent,
    MainWorkerComponent

  ],
  imports: [
    CommonModule,
    WorkerRoutingModule
  ]
})
export class WorkerModule { }
