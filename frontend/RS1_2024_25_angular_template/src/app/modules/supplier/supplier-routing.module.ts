import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardCooperatorComponent} from '../cooperator/dashboard-cooperator/dashboard-cooperator.component';
import {DashboardSupplierComponent} from './dashboard-supplier/dashboard-supplier.component';

const routes: Routes = [
  { path: 'dashboard-supplier', component: DashboardSupplierComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SupplierRoutingModule { }
