import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {HTTP_INTERCEPTORS} from '@angular/common/http';
import {MyAuthService} from './services/auth-services/my-auth.service';
import {SharedModule} from './modules/shared/shared.module';
import { HttpClientModule } from '@angular/common/http';
import { AuthModule} from './modules/auth/auth.module';
import { LandingPageComponent } from './modules/landing-page/landing-page/landing-page.component';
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
import {CarouselModule} from 'ngx-owl-carousel-o';


initializeApp(environment.firebase);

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
    MatSnackBarModule,
    BrowserModule,
    CarouselModule
  ],
  providers: [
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
