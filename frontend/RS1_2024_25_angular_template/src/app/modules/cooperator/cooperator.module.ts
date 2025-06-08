import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {CooperatorRoutingModule} from './cooperator-routing.module';
import {SideNavCooperatorComponent} from './dashboard-cooperator/side-nav-cooperator/side-nav-cooperator.component';
import {MainCooperatorComponent} from './dashboard-cooperator/main-cooperator/main-cooperator.component';
import {CooperatorAvailableOrdersComponent} from './cooperator-available-orders/cooperator-available-orders.component';
import {
  CooperatorDocumentManagementComponent
} from './cooperator-document-management/cooperator-document-management.component';
import {AdminModule} from '../admin/admin.module';
import {FormsModule} from '@angular/forms';
import {MatCheckbox} from '@angular/material/checkbox';
import {TranslatePipe} from '@ngx-translate/core';

@NgModule({
  declarations: [
    SideNavCooperatorComponent,
    MainCooperatorComponent,
    CooperatorAvailableOrdersComponent,
    CooperatorDocumentManagementComponent,
  ],
  imports: [CommonModule, CooperatorRoutingModule, AdminModule, FormsModule, MatCheckbox, TranslatePipe],
})
export class CooperatorModule {
}
