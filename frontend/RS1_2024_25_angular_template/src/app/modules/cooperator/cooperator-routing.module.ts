import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {
  CooperatorDocumentManagementComponent
} from './cooperator-document-management/cooperator-document-management.component';
import {CooperatorAvailableOrdersComponent} from './cooperator-available-orders/cooperator-available-orders.component';
import {authGuard} from '../auth/guards/auth.guard';

const routes: Routes = [
  {
    path: 'cooperator-available-orders',
    component: CooperatorAvailableOrdersComponent,
    data: {animation: 'admin-productsPage'},
    canActivate: [authGuard],
  },
  {
    path: 'cooperator-document-management',
    component: CooperatorDocumentManagementComponent,
    data: {animation: 'admin-productsPage'},
    canActivate: [authGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CooperatorRoutingModule {
}
