import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SupplierManagementRoutingModule } from './supplier-management-routing.module';
import { SupplierListComponent } from './supplier-list/supplier-list.component';
import { SupplierEditComponent } from './supplier-edit/supplier-edit.component';


@NgModule({
  declarations: [
    SupplierListComponent,
    SupplierEditComponent
  ],
  imports: [
    CommonModule,
    SupplierManagementRoutingModule
  ]
})
export class SupplierManagementModule { }
