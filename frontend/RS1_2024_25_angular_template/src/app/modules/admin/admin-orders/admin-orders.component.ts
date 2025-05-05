import {Component, HostListener, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {AuthService} from '../../../services/auth-services/auth.service';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {AudioService} from '../../../services/Audio-service/audio-service.service';
import {User} from '../../../models/user.model';
import {OrderEndpointsService} from '../../../endpoints/order-endpoints.service';
import {Order} from '../../../models/OrderDto';
import {OrderFilterOption} from '../../../Enums/OrderFilterEnum';
import {OrderStatus} from '../../../Enums/OrderStatusEnum';

@Component({
  selector: 'app-admin-orders',
  templateUrl: './admin-orders.component.html',
  styleUrl: './admin-orders.component.css',
  standalone: false
})
export class AdminOrdersComponent implements OnInit {
  user?: User;
  isDarkMode: boolean = false;
  currentStep = 1;
  searchQuery: string = '';

  //TABLE VARS / FILTERS -->
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  suggestedOrders: string[] = [];
  selectedSuggestionIndex: number = -1;
  orderFilterOption: OrderFilterOption = OrderFilterOption.Customer; // def:CustomerName
  filters = Object.keys(OrderFilterOption).filter(key => isNaN(Number(key)));
  IsFilterSelected: boolean = false;
  isChecked: boolean = false;
  currentPage: number = 1;
  pages: number = 0;
  //<--

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService,
    public themeService: ThemeService,
    public audioService: AudioService,
    private orderEndpointService: OrderEndpointsService) {

  }

  ngOnInit() {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
      this.loadOrders();
    });

    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
  }

  loadOrders(_pageNumber: number = 1, _pageSize: number = 5, _filterOption: OrderFilterOption = OrderFilterOption.NoFilter): void {
    let filterText=this.searchQuery;
    if (this.searchQuery == '')
      filterText = 'empty'

    this.orderEndpointService.getOrders({
      Filter: _filterOption,
      FilterText: filterText,
      Status: OrderStatus.InProgress,
      pageNumber: _pageNumber,
      pageSize: _pageSize
    }).subscribe({
      next: (response) => {
        this.orders = response.dataItems;
        this.filteredOrders = response.dataItems;
        this.suggestedOrders = [];
        this.selectedSuggestionIndex = -1;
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

  filterOrders() {
    const query: string = this.searchQuery.toLowerCase();
    if (this.orderFilterOption.toString() == "Customer") {
      this.filteredOrders = this.orders.filter(order =>
        order.customerName.toLowerCase().includes(query)
      );
      this.suggestedOrders = this.filteredOrders
        .map((order) => order.customerName)
        .slice(0, 5);
      this.selectedSuggestionIndex = -1;
    }
    if (this.orderFilterOption.toString() == 'OrderID') {
      this.filteredOrders = this.orders.filter((order) =>
        order.orderID.toLowerCase().includes(query)
      );
      this.suggestedOrders = this.filteredOrders
        .map((order) => order.orderID)
        .slice(0, 5);
      this.selectedSuggestionIndex = -1;
    }
    if (this.orderFilterOption.toString() == "Status") {
      this.filteredOrders = this.orders.filter(order =>
        // order.status == this.isChecked
        //  );
        this.suggestedOrders = this.filteredOrders
          .map((order) => order.status)
          .slice(0, 5));
      this.selectedSuggestionIndex = -1;
    }
  }

  applySuggestion(suggestion: string) {
    this.searchQuery = suggestion;
    this.filterOrders();
    this.suggestedOrders = [];
    this.selectedSuggestionIndex = -1;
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

  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.suggestedOrders.length > 0) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex + 1) % this.suggestedOrders.length;
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex - 1 + this.suggestedOrders.length) %
          this.suggestedOrders.length;
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (this.selectedSuggestionIndex >= 0) {
          this.applySuggestion(
            this.suggestedOrders[this.selectedSuggestionIndex]
          );
        }
      }
    }
  }
}
