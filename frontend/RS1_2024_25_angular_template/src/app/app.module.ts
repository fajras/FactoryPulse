import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {HTTP_INTERCEPTORS, HttpClient} from '@angular/common/http';
import {MyAuthInterceptor} from './services/auth-services/my-auth-interceptor.service';
import {MyAuthService} from './services/auth-services/my-auth.service';
import {SharedModule} from './modules/shared/shared.module';
import { HttpClientModule } from '@angular/common/http';
import { AuthModule} from './modules/auth/auth.module';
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
import {RouterModule} from '@angular/router';
import {WorkerModule} from './modules/worker/worker.module';
import {SupplierModule} from './modules/supplier/supplier.module';
import {CustomerModule} from './modules/customer/customer.module';
import {CooperatorModule} from './modules/cooperator/cooperator.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { environment } from "../environments/environment";
import { initializeApp } from "firebase/app";
import {AuthInterceptor} from './interceptors/auth.interceptor';
import {TranslateLoader, TranslateModule} from '@ngx-translate/core';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import {LanguageService} from './services/language.service';
initializeApp(environment.firebase);

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18/', '.json');
}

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
    CooperatorModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot({
      timeOut: 2000, // 3 seconds
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
    TranslateModule.forRoot({ // ✅ OVO je važno!
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
    MatSnackBarModule,
    BrowserModule,
  ],
  providers: [LanguageService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi:true
    },
    MyAuthService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
