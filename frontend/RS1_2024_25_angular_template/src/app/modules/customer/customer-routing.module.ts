import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {CustomerOrderListComponent} from './customer-order-list/customer-order-list.component';
import {authGuard} from '../auth/guards/auth.guard';

const routes: Routes = [
  {
    path: 'customer-order-list',
    component: CustomerOrderListComponent,
    canActivate: [authGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CustomerRoutingModule {
}
