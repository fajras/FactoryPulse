import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CooperatorManagementRoutingModule } from './cooperator-management-routing.module';
import { CooperatorListComponent } from './cooperator-list/cooperator-list.component';
import { CooperatorEditComponent } from './cooperator-edit/cooperator-edit.component';


@NgModule({
  declarations: [
    CooperatorListComponent,
    CooperatorEditComponent
  ],
  imports: [
    CommonModule,
    CooperatorManagementRoutingModule
  ]
})
export class CooperatorManagementModule { }
