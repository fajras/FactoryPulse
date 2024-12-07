import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardSupplierComponent} from '../supplier/dashboard-supplier/dashboard-supplier.component';
import {DashboardWorkerComponent} from './dashboard-worker/dashboard-worker.component';

const routes: Routes = [
  { path: 'dashboard-worker', component: DashboardWorkerComponent }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WorkerRoutingModule { }
