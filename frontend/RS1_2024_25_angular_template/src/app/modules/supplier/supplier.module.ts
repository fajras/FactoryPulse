import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SupplierRoutingModule } from './supplier-routing.module';
import { SideNavSupplierComponent } from './dashboard-supplier/side-nav-supplier/side-nav-supplier.component';
import { MainSupplierComponent } from './dashboard-supplier/main-supplier/main-supplier.component';
import { SupplierOrdersComponent } from './supplier-orders/supplier-orders.component';

@NgModule({
  declarations: [
    SideNavSupplierComponent,
    MainSupplierComponent,
    SupplierOrdersComponent,
  ],
  imports: [CommonModule, SupplierRoutingModule],
})
export class SupplierModule {}
