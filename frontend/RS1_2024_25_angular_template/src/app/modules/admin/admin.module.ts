import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {AdminRoutingModule} from './admin-routing.module';
import {DashboardComponent} from './dashboard/dashboard.component';
import {AdminLayoutComponent} from './admin-layout/admin-layout.component';
import {AdminErrorPageComponent} from './admin-error-page/admin-error-page.component';
import {FormsModule} from '@angular/forms';
import {SharedModule} from '../shared/shared.module';
import { HeaderComponent } from './dashboard/header/header.component';
import { SideNavComponent } from './dashboard/side-nav/side-nav.component';
import { MainComponent } from './dashboard/main/main.component';
import { TopWigetsComponent } from './dashboard/top-wigets/top-wigets.component';


@NgModule({
  declarations: [
    DashboardComponent,
    AdminLayoutComponent,
    AdminErrorPageComponent,
    HeaderComponent,
    SideNavComponent,
    MainComponent,
    TopWigetsComponent,


  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    FormsModule,
    SharedModule
  ],
  exports: [
    SideNavComponent,
    MainComponent
  ],
  providers: []
})
export class AdminModule {
}
