import { computed, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Widget } from '../models/dahsboard';
import { WorkerListComponent } from '../modules/admin/worker-list/worker-list.component';
import { CustomerListComponent } from '../modules/admin/customer-list/customer-list.component';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  widgets = signal<Widget[]>([
    {
      id: 1,
      label: 'Workers',
      content: WorkerListComponent,
    },
    {
      id: 2,
      label: 'Customers',
      content: CustomerListComponent,
    },
  ]);
  addedWidgets = signal<Widget[]>([
    {
      id: 1,
      label: 'Workers',
      content: WorkerListComponent,
    },
    {
      id: 2,
      label: 'Customers',
      content: CustomerListComponent,
    },
  ]);
  widgetsToAdd = computed(() => {
    const addedIds = this.addedWidgets().map((w) => w.id);
    return this.widgets().filter((w) => !addedIds.includes(w.id));
  });

  addWidget(w: Widget) {
    this.addedWidgets.set([...this.addedWidgets(), { ...w }]);
  }

  constructor(private http: HttpClient) {}
}
