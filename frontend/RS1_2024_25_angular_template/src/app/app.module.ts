import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';

import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {HTTP_INTERCEPTORS} from '@angular/common/http';
import {MyAuthInterceptor} from './services/auth-services/my-auth-interceptor.service';
import {MyAuthService} from './services/auth-services/my-auth.service';
import {SharedModule} from './modules/shared/shared.module';
import { HttpClientModule } from '@angular/common/http';
import { AuthModule } from './modules/auth/auth.module';
import { LandingPageComponent } from './modules/landing-page/landing-page/landing-page.component';
import {RegisterUserComponent} from './modules/public/register-user/register-user.component';
import {LoginComponent} from './modules/public/login/login.component';
import { DashboardComponent } from './modules/admin/dashboard/dashboard.component';
import { DashboardCustomerComponent } from './modules/customer/dashboard-customer/dashboard-customer.component';
import { SideNavComponent } from './modules/admin/dashboard/side-nav/side-nav.component';
import { MainComponent } from './modules/admin/dashboard/main/main.component';
import { DashboardCooperatorComponent } from './modules/cooperator/dashboard-cooperator/dashboard-cooperator.component';
import { DashboardWorkerComponent } from './modules/worker/dashboard-worker/dashboard-worker.component';
import {AdminModule} from './modules/admin/admin.module';
import { DashboardSupplierComponent } from './modules/supplier/dashboard-supplier/dashboard-supplier.component';
import { SideNavSupplierComponent } from './modules/supplier/dashboard-supplier/side-nav-supplier/side-nav-supplier.component';
import { MainSupplierComponent } from './modules/supplier/dashboard-supplier/main-supplier/main-supplier.component';
import { SideNavWorkerComponent } from './modules/worker/dashboard-worker/side-nav-worker/side-nav-worker.component';
import { MainWorkerComponent } from './modules/worker/dashboard-worker/main-worker/main-worker.component';
import { SideNavCooperatorComponent } from './modules/cooperator/dashboard-cooperator/side-nav-cooperator/side-nav-cooperator.component';
import { MainCooperatorComponent } from './modules/cooperator/dashboard-cooperator/main-cooperator/main-cooperator.component';
import { MainCustomerComponent } from './modules/customer/dashboard-customer/main-customer/main-customer.component';
import { SideNavCustomerComponent } from './modules/customer/dashboard-customer/side-nav-customer/side-nav-customer.component';
import {RouterModule} from '@angular/router';
import {WorkerModule} from './modules/worker/worker.module';
import {SupplierModule} from './modules/supplier/supplier.module';
import {CustomerModule} from './modules/customer/customer.module';
import {CooperatorModule} from './modules/cooperator/cooperator.module';

@NgModule({
  declarations: [
    AppComponent,
    LandingPageComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule,
    HttpClientModule,
    AuthModule,
    AdminModule,
    RouterModule,
    WorkerModule,
    SupplierModule,
    CustomerModule,
    CooperatorModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: MyAuthInterceptor,
      multi: true
    },
    MyAuthService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
