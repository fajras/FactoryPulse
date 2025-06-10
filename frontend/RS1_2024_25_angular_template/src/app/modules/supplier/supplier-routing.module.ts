import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from '../auth/guards/auth.guard';
import { SupplierOrdersComponent } from './supplier-orders/supplier-orders.component';
import { DocumentManagementComponent } from '../admin/document-management/document-management.component';

const routes: Routes = [
  {
    path: 'supplier-orders',
    component: SupplierOrdersComponent,
    canActivate: [authGuard],
  },
  {
    path: 'document-management',
    component: DocumentManagementComponent,
    canActivate: [authGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SupplierRoutingModule {}
