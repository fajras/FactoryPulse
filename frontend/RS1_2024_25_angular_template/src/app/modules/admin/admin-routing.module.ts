import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminErrorPageComponent } from './admin-error-page/admin-error-page.component';
import {FacilityAddComponent} from './facility-add/facility-add.component';
import {FacilityListComponent} from './facility/facility.component';
import {DocumentManagementComponent} from './document-management/document-management.component';


const routes: Routes = [
  { path: 'facility-list', component: FacilityListComponent },
  { path: 'add-facility', component: FacilityAddComponent },
  {
    path: '',
    component: AdminLayoutComponent,
    children: [

      {path:'document-management', component: DocumentManagementComponent },

      // Error Page for non-existing routes
      { path: '**', component: AdminErrorPageComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
