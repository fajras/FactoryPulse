import {
  AfterViewChecked,
  ChangeDetectorRef,
  Component,
  OnInit,
} from '@angular/core';
import {
  DisplayGrid,
  GridsterConfig,
  GridsterItem,
  GridType,
} from 'angular-gridster2';
import { TranslateService } from '@ngx-translate/core';
import { CooperatorService } from '../../../../endpoints/cooperator-endpoints/cooperator.service';
import { CustomerService } from '../../../../endpoints/customer-endpoints/customer.service';
import { SupplierService } from '../../../../endpoints/supplier-endpoints/supplier.service';
import {
  FacilityEndpointService,
  FacilityMachineStat,
} from '../../../../endpoints/facility-endpoint/facility-endpoint.service';
import { StorageEndpointService } from '../../../../endpoints/storage-endpoints/storage-endpoint.service';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

type WidgetType = 'text' | 'chart' | 'table';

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
export class MainComponent implements OnInit, AfterViewChecked {
  constructor(
    private customerService: CustomerService,
    private cooperatorService: CooperatorService,
    private supplierService: SupplierService,
    private machineService: FacilityEndpointService,
    private materialService: StorageEndpointService,
    private translate: TranslateService,
    private cdRef: ChangeDetectorRef
  ) {
    this.translate.onLangChange.subscribe(() => {
      this.updateTranslatedNames();
    });
  }
  charts: { [id: string]: Chart } = {};
  drawnCharts: Set<string> = new Set();
  options!: GridsterConfig;
  showDropdown = false;
  selectedWidgetId: string | null = null;
  allWidgets: WidgetDefinition[] = [];
  dashboard: Array<
    CustomWidget & { data?: number[]; labels?: string[]; materials?: any[] }
  > = [];

  availableWidgets: WidgetType[] = ['text', 'chart', 'table'];

  ngAfterViewChecked(): void {
    for (let item of this.dashboard) {
      if (
        item.type === 'chart' &&
        item.labels &&
        item.data &&
        !this.drawnCharts.has(item.id)
      ) {
        const canvas = document.getElementById(
          'chart-' + item.id
        ) as HTMLCanvasElement;

        if (canvas) {
          if (this.charts[item.id]) {
            this.charts[item.id].destroy();
          }

          this.charts[item.id] = new Chart(canvas.getContext('2d')!, {
            type: 'bar',
            data: {
              labels: item.labels,
              datasets: [
                {
                  label: 'Machines per Facility',
                  data: item.data,
                  backgroundColor: '#600808',
                  borderColor: '#600808',
                  borderWidth: 1,
                },
              ],
            },
            options: {
              responsive: true,
              scales: {
                y: {
                  beginAtZero: true,
                  ticks: { precision: 0 },
                },
              },
            },
          });

          this.drawnCharts.add(item.id);
        }
      }
    }
  }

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
        case 'w5':
          widget.name = this.translate.instant('Dashboard.MachinesPerFacility');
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
            : widget.id === 'w4'
            ? 'LowStockMaterials'
            : 'MachinesPerFacility'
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
      {
        id: 'w5',
        name: this.translate.instant('Dashboard.MachinesPerFacility'),
        type: 'chart',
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
      minCols: 6,
      minRows: 6,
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
    if (this.dashboard.find((w) => w.id === 'w5')) {
      this.machineService.getMachineCountsPerFacility().subscribe((stats) => {
        const labels = stats.map((s: FacilityMachineStat) => s.facilityName);
        const data = stats.map((s: FacilityMachineStat) => s.machineCount);
        this.updateOrAddWidget('w5', { labels, data });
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
      w5: 'Dashboard.MachinesPerFacility',
    };

    const translatedName = this.translate.instant(nameMap[id]);

    if (index > -1) {
      const existing = this.dashboard[index];
      existing.name =
        translatedName + (typeof value === 'number' ? ': ' + value : '');

      if (id === 'w4') {
        existing.materials = value;
      }

      if (id === 'w5') {
        existing.labels = value.labels;
        existing.data = value.data;
      }
    } else {
      const widget: CustomWidget & {
        data?: number[];
        labels?: string[];
        materials?: any[];
      } = {
        id,
        name: translatedName + (typeof value === 'number' ? ': ' + value : ''),
        type: id === 'w4' ? 'table' : id === 'w5' ? 'chart' : 'text',
        materials: id === 'w4' ? value : undefined,
        labels: id === 'w5' ? value.labels : undefined,
        data: id === 'w5' ? value.data : undefined,
        cols: id === 'w4' || id === 'w5' ? 2 : 1,
        rows: id === 'w4' || id === 'w5' ? 2 : 1,
        x: undefined as unknown as number,
        y: undefined as unknown as number,
      };

      this.dashboard.push(widget);
      this.cdRef.detectChanges();

      if (id === 'w5') {
        setTimeout(() => {
          const canvas = document.getElementById(
            'chart-' + id
          ) as HTMLCanvasElement;
          if (canvas) {
            new Chart(canvas.getContext('2d')!, {
              type: 'bar',
              data: {
                labels: value.labels,
                datasets: [
                  {
                    label: translatedName,
                    data: value.data,
                    backgroundColor: '#600808',
                    borderColor: '#600808',
                    borderWidth: 1,
                  },
                ],
              },
              options: {
                responsive: true,
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: { precision: 0 },
                  },
                },
              },
            });
            this.drawnCharts.add(id);
          }
        }, 0);
      }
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
      case 'w5':
        this.machineService
          .getMachineCountsPerFacility()
          .subscribe((stats: FacilityMachineStat[]) => {
            const labels = stats.map(
              (s: FacilityMachineStat) => s.facilityName
            );
            const data = stats.map((s: FacilityMachineStat) => s.machineCount);
            this.updateOrAddWidget('w5', { labels, data });
          });
        break;
    }
    this.showDropdown = false;
  }

  removeWidget(widget: CustomWidget): void {
    this.dashboard = this.dashboard.filter((w) => w.id !== widget.id);
    localStorage.setItem('dashboard', JSON.stringify(this.dashboard));
  }

  ngOnDestroy(): void {
    Object.values(this.charts).forEach((chart) => chart.destroy());
    this.charts = {};
  }
}
