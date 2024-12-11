import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminErrorPageComponent } from './admin-error-page/admin-error-page.component';


const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [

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
