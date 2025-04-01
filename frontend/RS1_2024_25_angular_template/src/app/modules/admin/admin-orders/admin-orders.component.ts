import {Component, OnInit} from '@angular/core';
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

  loadOrders(): void {
    this.orderEndpointService.getOrders().subscribe({
      next: (response: Order[]) => {
        this.orders = response;
        this.filteredOrders = response;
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
    switch (this.orderFilterOption) {
      case OrderFilterOption.Customer:
        this.filteredOrders = this.orders.filter(order => {
          order.customerName.toLowerCase().includes(query);
        });
        this.suggestedOrders = this.filteredOrders
          .map((order) => order.customerName)
          .slice(0, 5);
        this.selectedSuggestionIndex = -1;
        break;
      case OrderFilterOption.OrderID:
        this.filteredOrders = this.orders.filter(order => {
          order.orderID.toLowerCase().includes(query);
        });
        this.suggestedOrders = this.filteredOrders
          .map((order) => order.orderID)
          .slice(0, 5);
        this.selectedSuggestionIndex = -1;
        break;
      case OrderFilterOption.Status:
        this.filteredOrders = this.orders.filter(order => {
          order.status.toLowerCase().includes(query);
        });
        this.suggestedOrders = this.filteredOrders
          .map((order) => order.status)
          .slice(0, 5);
        this.selectedSuggestionIndex = -1;
        break;
    }

  }

  applySuggestion(suggestion: string) {
    this.searchQuery = suggestion;
    this.filterOrders();
    this.suggestedOrders = [];
    this.selectedSuggestionIndex = -1;
  }
}
