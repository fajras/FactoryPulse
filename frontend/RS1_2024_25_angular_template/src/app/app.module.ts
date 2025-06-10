import {LOCALE_ID, NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {HTTP_INTERCEPTORS, HttpClient, HttpClientModule} from '@angular/common/http';
import {MyAuthService} from './services/auth-services/my-auth.service';
import {SharedModule} from './modules/shared/shared.module';
import {AuthModule} from './modules/auth/auth.module';
import {LandingPageComponent} from './modules/landing-page/landing-page/landing-page.component';
import {AdminModule} from './modules/admin/admin.module';
import {RouterModule} from '@angular/router';
import {WorkerModule} from './modules/worker/worker.module';
import {SupplierModule} from './modules/supplier/supplier.module';
import {CustomerModule} from './modules/customer/customer.module';
import {CooperatorModule} from './modules/cooperator/cooperator.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {ToastrModule} from 'ngx-toastr';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {environment} from '../environments/environment';
import {initializeApp} from 'firebase/app';
import {AuthInterceptor} from './interceptors/auth.interceptor';
import {CarouselModule} from 'ngx-owl-carousel-o';
import {TranslateLoader, TranslateModule} from '@ngx-translate/core';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import {LanguageService} from './services/language.service';
import {MatButton} from '@angular/material/button';
import {MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle,} from '@angular/material/dialog';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MAT_DATE_LOCALE, MatNativeDateModule} from '@angular/material/core';
import {DeleteDialogComponent} from './modules/shared/delete-dialog/delete-dialog.component';
import {OrderDetailsDialogComponent} from './modules/shared/order-details-dialog/order-details-dialog.component';
import {
  ProductDescriptionDialogComponent
} from './modules/shared/product-description-dialog/product-description-dialog.component';
import {registerLocaleData} from '@angular/common';
import localeBs from '@angular/common/locales/bs';

initializeApp(environment.firebase);

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18/', '.json');
}

registerLocaleData(localeBs);

@NgModule({
  declarations: [
    AppComponent,
    LandingPageComponent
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
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    MatSnackBarModule,
    BrowserModule,
    CarouselModule,
    MatButton,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle,
    ProductDescriptionDialogComponent,
    DeleteDialogComponent,
    OrderDetailsDialogComponent,
    MatDatepickerModule,
    MatNativeDateModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    LanguageService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
    {provide: LOCALE_ID, useValue: 'bs-BA'},
    {provide: MAT_DATE_LOCALE, useValue: 'bs-BA'},
    MyAuthService,
  ],
  bootstrap: [AppComponent],
})

export class AppModule {
}
