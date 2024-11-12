import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CooperatorListComponent } from './cooperator-list/cooperator-list.component';
import { CooperatorEditComponent } from './cooperator-edit/cooperator-edit.component';

const routes: Routes = [
  { path: 'list', component: CooperatorListComponent },
  { path: 'edit/:id', component: CooperatorEditComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CooperatorManagementRoutingModule { }
