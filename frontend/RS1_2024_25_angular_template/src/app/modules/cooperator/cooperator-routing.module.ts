import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardCooperatorComponent} from './dashboard-cooperator/dashboard-cooperator.component';

const routes: Routes = [
  { path: 'dashboard-cooperator', component: DashboardCooperatorComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CooperatorRoutingModule { }
