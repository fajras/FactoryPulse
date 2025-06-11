import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {WorkerRoutingModule} from './worker-routing.module';
import {SideNavWorkerComponent} from './dashboard-worker/side-nav-worker/side-nav-worker.component';
import {MainWorkerComponent} from './dashboard-worker/main-worker/main-worker.component';
import {WorkerTasksComponent} from './worker-tasks/worker-tasks.component';
import {TranslatePipe} from '@ngx-translate/core';
import {AdminModule} from "../admin/admin.module";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";

@NgModule({
  declarations: [
    SideNavWorkerComponent,
    MainWorkerComponent,
    WorkerTasksComponent,
  ],
  imports: [CommonModule, WorkerRoutingModule, TranslatePipe, AdminModule, ReactiveFormsModule, FormsModule],
})
export class WorkerModule {
}
