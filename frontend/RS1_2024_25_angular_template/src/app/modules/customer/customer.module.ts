import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {CustomerRoutingModule} from './customer-routing.module';
import {CustomerOrderListComponent} from './customer-order-list/customer-order-list.component';
import {FormsModule} from '@angular/forms';
import {AdminModule} from '../admin/admin.module';
import {MatCheckbox} from '@angular/material/checkbox';
import {TranslatePipe} from '@ngx-translate/core';

@NgModule({
  declarations: [
    CustomerOrderListComponent,
  ],
  imports: [CommonModule, CustomerRoutingModule, FormsModule, AdminModule, MatCheckbox, TranslatePipe],
})
export class CustomerModule {
}
