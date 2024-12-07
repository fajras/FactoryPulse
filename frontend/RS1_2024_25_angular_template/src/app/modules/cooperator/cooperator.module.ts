import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CooperatorRoutingModule } from './cooperator-routing.module';
import {DashboardCooperatorComponent} from './dashboard-cooperator/dashboard-cooperator.component';
import {SideNavCooperatorComponent} from './dashboard-cooperator/side-nav-cooperator/side-nav-cooperator.component';
import {MainCooperatorComponent} from './dashboard-cooperator/main-cooperator/main-cooperator.component';


@NgModule({
  declarations: [
    DashboardCooperatorComponent,
    SideNavCooperatorComponent,
    MainCooperatorComponent
  ],
  imports: [
    CommonModule,
    CooperatorRoutingModule,

  ]
})
export class CooperatorModule { }
