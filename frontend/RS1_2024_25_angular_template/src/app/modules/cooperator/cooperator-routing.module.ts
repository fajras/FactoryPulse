import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardCooperatorComponent} from './dashboard-cooperator/dashboard-cooperator.component';
import {CooperatorDocumentManagementComponent} from './cooperator-document-management/cooperator-document-management.component';

const routes: Routes = [
  { path: 'dashboard-cooperator', component: DashboardCooperatorComponent},
  {path: 'cooperator-document-management', component: CooperatorDocumentManagementComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CooperatorRoutingModule { }
