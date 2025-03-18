import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {DashboardCooperatorComponent} from './dashboard-cooperator/dashboard-cooperator.component';
import {CooperatorDocumentManagementComponent} from './cooperator-document-management/cooperator-document-management.component';
import {CooperatorAvailableOrdersComponent} from './cooperator-available-orders/cooperator-available-orders.component';
import {CooperatorMyOrdersComponent} from './cooperator-my-orders/cooperator-my-orders.component';
import {authGuard} from '../auth/guards/auth.guard';

const routes: Routes = [
  { path: 'dashboard-cooperator', component: DashboardCooperatorComponent, canActivate: [authGuard] },
  { path: 'cooperator-available-orders', component: CooperatorAvailableOrdersComponent, canActivate: [authGuard] },
  { path: 'cooperator-my-orders', component: CooperatorMyOrdersComponent , canActivate: [authGuard]},
  {path: 'cooperator-document-management',component: CooperatorDocumentManagementComponent, canActivate: [authGuard] },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CooperatorRoutingModule {}
