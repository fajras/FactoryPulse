import {NgModule} from '@angular/core';
import {CommonModule, NgOptimizedImage} from '@angular/common';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {AdminRoutingModule} from './admin-routing.module';
import {DashboardComponent} from './dashboard/dashboard.component';
import {AdminErrorPageComponent} from './admin-error-page/admin-error-page.component';
import {FormsModule} from '@angular/forms';
import {SharedModule} from '../shared/shared.module';
import { HeaderComponent } from './dashboard/header/header.component';
import { SideNavComponent } from './dashboard/side-nav/side-nav.component';
import { MainComponent } from './dashboard/main/main.component';
import { TopWigetsComponent } from './dashboard/top-wigets/top-wigets.component';
import { CooperatorEditComponent } from './cooperator-edit/cooperator-edit.component';
import { CooperatorListComponent } from './cooperator-list/cooperator-list.component';
import { WorkerListComponent } from './worker-list/worker-list.component';
import { CustomerEditComponent } from './customer-edit/customer-edit.component';
import { CustomerListComponent } from './customer-list/customer-list.component';
import {SupplierListComponent} from './supplier-list/supplier-list.component';
import {SupplierEditComponent} from './supplier-edit/supplier-edit.component';
import { FacilityListComponent } from './facility/facility.component';
import { AdminTasksComponent } from './admin-tasks/admin-tasks.component';
import { AdminOrdersComponent } from './admin-orders/admin-orders.component';
import { AdminPurchasesComponent } from './admin-purchases/admin-purchases.component';
import { AdminStorageComponent } from './admin-storage/admin-storage.component';
import { FacilityAddComponent } from './facility-add/facility-add.component';
import {DocumentEditComponent} from './document-edit/document-edit.component';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import {AdminProductsComponent} from './admin-products/admin-products.component';
import {AdminProductAddComponent} from './admin-product-add/admin-product-add.component';
import { NgFor } from '@angular/common';
import { Component} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  CarouselHolderComponent,
} from './carousel-holder-component/carousel-holder-component.component';
import {CarouselModule} from 'ngx-owl-carousel-o';
import {TranslateModule} from '@ngx-translate/core';
import {MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle} from "@angular/material/dialog";
import {MatButton} from '@angular/material/button';
import {WidgetComponent} from "../../../components/widget.component";
import {MatButton} from '@angular/material/button';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';


@NgModule({
  declarations: [
    DashboardComponent,
    AdminErrorPageComponent,
    HeaderComponent,
    SideNavComponent,
    MainComponent,
    TopWigetsComponent,
    CooperatorEditComponent,
    CooperatorListComponent,
    WorkerListComponent,
    CustomerEditComponent,
    CustomerListComponent,
    SupplierListComponent,
    SupplierEditComponent,
    FacilityListComponent,
    AdminTasksComponent,
    AdminOrdersComponent,
    AdminPurchasesComponent,
    AdminStorageComponent,
    FacilityAddComponent,
    DocumentEditComponent,
    AdminLayoutComponent,
    AdminProductsComponent,
    AdminProductAddComponent,
    CarouselHolderComponent ,
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    FormsModule,
    SharedModule,
    MatSnackBarModule,
    TranslateModule,
    MatSnackBarModule,
    NgFor,
    RouterLink,
    NgOptimizedImage,
    CarouselModule,
    TranslateModule.forChild(),
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButton,
    MatDialogTitle
    WidgetComponent,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger
  ],
  exports: [
    SideNavComponent,
    MainComponent,
    HeaderComponent
  ],
  providers: []
})
export class AdminModule {
}
