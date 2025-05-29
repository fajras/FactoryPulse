import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from '../auth/guards/auth.guard';
import { WorkerTasksComponent } from './worker-tasks/worker-tasks.component';

const routes: Routes = [
  {
    path: 'worker-tasks',
    component: WorkerTasksComponent,
    canActivate: [authGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WorkerRoutingModule {}
