import { Component, inject, OnInit } from '@angular/core';
import { GridsterConfig, GridsterItem } from 'angular-gridster2';
import { GridType, DisplayGrid } from 'angular-gridster2';
import { TranslateService } from '@ngx-translate/core';
import { CooperatorService } from '../../../../endpoints/cooperator-endpoints/cooperator.service';
import { CustomerService } from '../../../../endpoints/customer-endpoints/customer.service';
import { SupplierService } from '../../../../endpoints/supplier-endpoints/supplier.service';
import { FacilityEndpointService } from '../../../../endpoints/facility-endpoint/facility-endpoint.service';
import { StorageEndpointService } from '../../../../endpoints/storage-endpoints/storage-endpoint.service';
import { provideCharts } from 'ng2-charts';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from '../../../../app.component';
type WidgetType = 'text' | 'chart' | 'table';
bootstrapApplication(AppComponent, {
  providers: [provideCharts()],
});
interface WidgetDefinition {
  id: string;
  name: string;
  type: WidgetType;
}

interface CustomWidget extends GridsterItem {
  id: string;
  type: WidgetType;
  name: string;
}
@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrl: './main.component.css',
  standalone: false,
})
export class MainComponent implements OnInit {
  constructor(
    private customerService: CustomerService,
    private cooperatorService: CooperatorService,
    private supplierService: SupplierService,
    private machineService: FacilityEndpointService,
    private materialService: StorageEndpointService,
    private translate: TranslateService
  ) {
    this.translate.onLangChange.subscribe(() => {
      this.updateTranslatedNames();
    });
  }
  options!: GridsterConfig;
  showDropdown = false;
  selectedWidgetId: string | null = null;
  allWidgets: WidgetDefinition[] = [];
  dashboard: Array<
    CustomWidget & { data?: number[]; labels?: string[]; materials?: any[] }
  > = [];

  availableWidgets: WidgetType[] = ['text', 'chart', 'table'];

  updateTranslatedNames(): void {
    for (let widget of this.dashboard) {
      switch (widget.id) {
        case 'w1':
          widget.name =
            this.translate.instant('Dashboard.CustomerCount') +
            (widget.name.includes(':') ? widget.name.split(':')[1] : '');
          break;
        case 'w2':
          widget.name =
            this.translate.instant('Dashboard.CooperatorCount') +
            (widget.name.includes(':') ? widget.name.split(':')[1] : '');
          break;
        case 'w3':
          widget.name =
            this.translate.instant('Dashboard.SupplierCount') +
            (widget.name.includes(':') ? widget.name.split(':')[1] : '');
          break;
        case 'w4':
          widget.name = this.translate.instant('Dashboard.LowStockMaterials');
          break;
      }
    }
    this.allWidgets = this.allWidgets.map((widget) => ({
      ...widget,
      name: this.translate.instant(
        `Dashboard.${
          widget.id === 'w1'
            ? 'CustomerCount'
            : widget.id === 'w2'
            ? 'CooperatorCount'
            : widget.id === 'w3'
            ? 'SupplierCount'
            : 'LowStockMaterials'
        }`
      ),
    }));
  }

  ngOnInit(): void {
    this.allWidgets = [
      {
        id: 'w1',
        name: this.translate.instant('Dashboard.CustomerCount'),
        type: 'text',
      },
      {
        id: 'w2',
        name: this.translate.instant('Dashboard.CooperatorCount'),
        type: 'text',
      },
      {
        id: 'w3',
        name: this.translate.instant('Dashboard.SupplierCount'),
        type: 'text',
      },
      {
        id: 'w4',
        name: this.translate.instant('Dashboard.LowStockMaterials'),
        type: 'text',
      },
    ];

    this.options = {
      gridType: GridType.Fit,
      displayGrid: DisplayGrid.None,
      draggable: { enabled: true },
      resizable: { enabled: true },
      pushItems: true,
      swap: true,
      margin: 10,
      outerMargin: false,
      minCols: 4,
      minRows: 4,
    };
    const saved = localStorage.getItem('dashboard');
    if (saved) {
      try {
        this.dashboard = JSON.parse(saved);
        this.updateTranslatedNames();
      } catch {
        this.dashboard = [];
      }
    }

    if (this.dashboard.find((w) => w.id === 'w1')) {
      this.customerService.getCustomerCount().subscribe((count) => {
        this.updateOrAddWidget('w1', count);
      });
    }

    if (this.dashboard.find((w) => w.id === 'w2')) {
      this.cooperatorService.getCooperatorCount().subscribe((count) => {
        this.updateOrAddWidget('w2', count);
      });
    }

    if (this.dashboard.find((w) => w.id === 'w3')) {
      this.supplierService.getSupplierCount().subscribe((count) => {
        this.updateOrAddWidget('w3', count);
      });
    }

    if (this.dashboard.find((w) => w.id === 'w4')) {
      this.materialService.getLowStockMaterials().subscribe((materials) => {
        this.updateOrAddWidget('w4', materials);
      });
    }
  }
  updateOrAddWidget(id: string, value: any): void {
    const index = this.dashboard.findIndex((w) => w.id === id);
    const nameMap: Record<string, string> = {
      w1: 'Dashboard.CustomerCount',
      w2: 'Dashboard.CooperatorCount',
      w3: 'Dashboard.SupplierCount',
      w4: 'Dashboard.LowStockMaterials',
    };

    if (index > -1) {
      const existing = this.dashboard[index];
      existing.name =
        this.translate.instant(nameMap[id]) +
        (typeof value === 'number' ? ': ' + value : '');
      if (id === 'w4') {
        existing.materials = value;
      }
    } else {
      const widget: CustomWidget = {
        id,
        name:
          this.translate.instant(nameMap[id]) +
          (typeof value === 'number' ? ': ' + value : ''),
        type: id === 'w4' ? 'table' : 'text',
        materials: value,
        cols: id === 'w4' ? 2 : 1,
        rows: 1,
        x: 0,
        y: 0,
      };

      this.dashboard.push(widget);
    }

    localStorage.setItem('dashboard', JSON.stringify(this.dashboard));
  }

  getAvailableWidgets(): WidgetDefinition[] {
    const usedIds = this.dashboard.map((w) => w.id);
    return this.allWidgets.filter((w) => !usedIds.includes(w.id));
  }

  hovered: string | null = null;

  addWidgetById(widgetId: string): void {
    switch (widgetId) {
      case 'w1':
        this.customerService
          .getCustomerCount()
          .subscribe((count) => this.updateOrAddWidget('w1', count));
        break;
      case 'w2':
        this.cooperatorService
          .getCooperatorCount()
          .subscribe((count) => this.updateOrAddWidget('w2', count));
        break;
      case 'w3':
        this.supplierService
          .getSupplierCount()
          .subscribe((count) => this.updateOrAddWidget('w3', count));
        break;
      case 'w4':
        this.materialService
          .getLowStockMaterials()
          .subscribe((materials) => this.updateOrAddWidget('w4', materials));
        break;
    }
    this.showDropdown = false;
  }

  removeWidget(widget: CustomWidget): void {
    this.dashboard = this.dashboard.filter((w) => w.id !== widget.id);
    localStorage.setItem('dashboard', JSON.stringify(this.dashboard));
  }
}
