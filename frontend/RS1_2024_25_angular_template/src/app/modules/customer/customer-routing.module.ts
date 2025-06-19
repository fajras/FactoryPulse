import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {CustomerOrderListComponent} from './customer-order-list/customer-order-list.component';
import {authGuard} from '../auth/guards/auth.guard';
import {CustomerProductsComponent} from './customer-product-list/customer-products/customer-products.component';

const routes: Routes = [
  {
    path: 'customer-order-list',
    component: CustomerOrderListComponent,
    data: {animation: 'admin-productsPage'},
    canActivate: [authGuard],
  },
  {
    path: 'customer-product-list',
    component: CustomerProductsComponent,
    data: {animation: 'admin-productsPage'},
    canActivate: [authGuard],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CustomerRoutingModule {
}
