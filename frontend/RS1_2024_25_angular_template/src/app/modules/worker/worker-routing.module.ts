import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardSupplierComponent} from '../supplier/dashboard-supplier/dashboard-supplier.component';
import {DashboardWorkerComponent} from './dashboard-worker/dashboard-worker.component';
import {authGuard} from '../auth/guards/auth.guard';
import {WorkerTasksComponent} from './worker-tasks/worker-tasks.component';

const routes: Routes = [
  { path: 'dashboard-worker', component: DashboardWorkerComponent, canActivate: [authGuard] },
  { path: 'worker-tasks', component: WorkerTasksComponent, canActivate: [authGuard] },


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WorkerRoutingModule { }
