import {Component, HostListener, inject, OnInit} from '@angular/core';
import {User} from '../../../models/user.model';
import {Order} from '../../../models/OrderDto';
import {OrderFilterOption} from '../../../Enums/OrderFilterEnum';
import {AuthService} from '../../../services/auth-services/auth.service';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {AudioService} from '../../../services/Audio-service/audio.service';
import {OrderEndpointsService} from '../../../endpoints/order-endpoints/order-endpoints.service';
import {DeleteDialogComponent} from '../../shared/delete-dialog/delete-dialog.component';
import {LocationDto} from '../../../models/LocationDto';
import {OrderDetailsDialogComponent} from '../../shared/order-details-dialog/order-details-dialog.component';
import {OrderCreateDialogComponent} from '../../shared/order-create-dialog/order-create-dialog.component';
import {MatDialog} from '@angular/material/dialog';
import {OrderStatus} from '../../../Enums/OrderStatusEnum';
import {LanguageService} from '../../../services/language.service';

@Component({
  selector: 'app-customer-order-list',
  templateUrl: './customer-order-list.component.html',
  styleUrl: './customer-order-list.component.css',
  standalone: false
})
export class CustomerOrderListComponent implements OnInit {
  user?: User;
  isDarkMode: boolean = false;
  currentStep = 1;
  searchQuery: string = '';

  //TABLE VARS / FILTERS -->
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  suggestedOrders: string[] = [];
  selectedSuggestionIndex: number = -1;
  orderFilterOption: OrderFilterOption = OrderFilterOption["No Filter"];
  filters = Object.keys(OrderFilterOption).filter(key => isNaN(Number(key)));
  isEditActive: boolean = false;
  currentPage: number = 1;
  pages: number = 0;
  selectedOrderStatus: OrderStatus = OrderStatus["No Status"];
  orderStatusArray: string[] = Object.keys(OrderStatus).filter(key => isNaN(Number(key)));

  //<--

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService,
    public themeService: ThemeService,
    public audioService: AudioService,
    protected orderEndpointService: OrderEndpointsService,
    public languageService: LanguageService) {

  }

  ngOnInit() {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
      this.orderFilterOption = this.filters[0] as unknown as OrderFilterOption;
      this.loadOrders();
    });

    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
  }

  loadOrders(_pageNumber: number = 1, _pageSize: number = 5, _filterOption: OrderFilterOption = OrderFilterOption["No Filter"]): void {
    let filterText = this.searchQuery;
    if (this.searchQuery == '')
      filterText = "empty";

    this.orderEndpointService.getOrders({
      Filter: this.mapOrderFilter(),
      FilterText: filterText,
      Status: this.mapOrderStatus(),
      pageNumber: _pageNumber,
      pageSize: _pageSize
    }).subscribe({
      next: (response) => {
        if (response.dataItems.length == 0) {
          if (this.currentPage > 1)
            this.currentPage = this.currentPage - 1;
          this.loadOrders();
        }
        this.orders = response.dataItems;
        this.filteredOrders = response.dataItems;
        this.pages = response.totalPages;
      },
      error: (err) => {
        this.toastr.error(err.message, "ERROR:");
        this.audioService.playErrorAudio();
      }
    });
  }

  goBack(): void {
    if (this.currentStep === 1) {
      this.audioService.playClickAudio();
      this.router.navigate(['/landing-page']);
    }
  }

  onLogout(): void {
    this.audioService.playClickAudio();
    this.authService.logout();
    this.router.navigateByUrl('/');
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (
      !target.closest('.search-container')
    ) {
      this.suggestedOrders = [];
      this.selectedSuggestionIndex = -1;
    }
  }

  mapOrderFilter(): string {
    switch (this.orderFilterOption.toString()) {
      case 'Customer':
        return "Customer";
      case 'OrderID':
        return "OrderID";
      case 'Status':
        return 'Status';
      case 'No Filter':
        return "NoFilter";
      default:
        return "NoFilter";
    }
  }

  mapOrderStatus(): string {
    switch (this.selectedOrderStatus.toString()) {
      case 'Approved':
        return "Approved";
      case 'Rejected':
        return "Rejected";
      case 'No Status':
        return "NoStatus";
      case 'Completed':
        return "Completed";
      case 'In Progress':
        return "InProgress";
      case 'Pending Approval':
        return "PendingApproval";
      default:
        return "NoStatus";
    }
  }

  stringToEnum(input: string) {
    return OrderStatus[input as keyof typeof OrderStatus];
  }

  openDialogDelete(orderName: string, orderDescription: string): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      width: '600px',
      data: {Title: orderName, Description: orderDescription, darkMode: this.isDarkMode},
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.orderEndpointService.deleteOrder(orderName).subscribe({
          next: (resault: boolean) => {
            this.toastr.success(`Order (${orderName}) deleted!`, 'SUCCESS');
            this.audioService.playNotificationAudio();
            this.loadOrders(this.currentPage);
          },
          error: (err) => {
            this.toastr.error(err.message, "ERROR:");
            this.audioService.playErrorAudio();
          }
        });
      }
    });
  }

  openDialogView(OrderID: string, Location: LocationDto): void {
    const dialogRef = this.dialogView.open(OrderDetailsDialogComponent, {
      width: '800px',       // or '90%' for responsive design
      maxHeight: '90vh',
      data: {OrderID: OrderID, darkMode: this.isDarkMode, Location: Location},
    });

    dialogRef.afterClosed().subscribe(result => {
    });
  }

  openDialogCreate(order?: Order, isEditMode: boolean = false) {
    const dialogRef = this.dialogCreate.open(OrderCreateDialogComponent, {
      width: '800px',       // or '90%' for responsive design
      maxHeight: '90vh',
      data: {
        UserID: this.user?.id,
        Role: this.user?.role,
        Order: order,
        isEditMode: isEditMode,
        darkMode: this.isDarkMode
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (!isEditMode)
          this.toastr.success('Order created !', "SUCCESS:");
        else
          this.toastr.success('Order updated !', "SUCCESS:");
        this.audioService.playNotificationAudio();
      }
      this.loadOrders(this.currentPage);
    });
  }

  changeLanguage(lang: string) {
    this.languageService.changeLanguage(lang);
  }

  protected readonly OrderStatus = OrderStatus;
  protected readonly toString = toString;
  readonly dialog = inject(MatDialog);
  readonly dialogView: MatDialog = inject(MatDialog);
  readonly dialogCreate: MatDialog = inject(MatDialog);
}
