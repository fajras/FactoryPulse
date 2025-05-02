import { Component, HostListener } from '@angular/core';
import { User } from '../../../models/user.model';
import { AuthService } from '../../../services/auth-services/auth.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../../../services/Theme-service/theme.service';
import { CustomerService } from '../../../endpoints/customer-endpoints/customer.service';
import { Customer } from '../../../models/customer.model';
import { MyPagedRequest } from '../../../helper/my-paged-request';
import { AudioService } from '../../../services/Audio-service/audio-service.service';

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.css',
  standalone: false,
})
export class CustomerListComponent {
  user?: User;
  customers: Customer[] = [];
  filteredCustomers: Customer[] = [];
  suggestedCustomers: string[] = [];
  searchQuery: string = '';
  currentStep = 1;
  selectedSuggestionIndex: number = -1;

  pageNumber: number = 1;
  totalPages: number = 0;
  totalItems: number = 0;
  pages: number[] = [];

  constructor(
    private authService: AuthService,
    private router: Router,
    private http: HttpClient,
    private toastr: ToastrService,
    public themeService: ThemeService,
    private customerService: CustomerService,
    private audioService: AudioService
  ) {}
  isDarkMode: boolean = false;
  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
    });

    this.loadCustomers();
    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
  }

  onLogout(): void {
    this.audioService.playClickAudio();
    this.authService.logout();
    this.router.navigateByUrl('/landing-page');
  }

  goBack(): void {
    if (this.currentStep === 1) {
      this.router.navigate(['admin/dashboard']);
    }
  }

  loadCustomers(page: number = 1, pageSize: number = 10): void {
    const request: MyPagedRequest = { pageNumber: page, pageSize: pageSize };
    this.customerService.getCustomers(request).subscribe({
      next: (data) => {
        this.customers = data.dataItems.sort((a, b) =>
          a.companyName.localeCompare(b.companyName)
        );
        this.filteredCustomers = [...this.customers];
        this.totalItems = data.totalCount;
        this.totalPages = Math.ceil(this.totalItems / pageSize);
        this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
        this.selectedSuggestionIndex = -1;
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to load customers:', err);
      },
    });
  }
  loadPage(event: Event) {
    console.log((event.target as HTMLSelectElement).value);
    this.pageNumber = parseInt((event.target as HTMLSelectElement).value, 10);
    this.loadCustomers();
  }
  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
  }
  editCustomer(customerId: number): void {
    this.router.navigate(['admin/customer-edit', customerId]);
  }

  filterCustomer(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredCustomers = this.customers.filter((costumer) =>
      costumer.companyName.toLowerCase().includes(query)
    );

    this.suggestedCustomers = this.filteredCustomers
      .map((costumer) => costumer.companyName)
      .slice(0, 5);
    this.selectedSuggestionIndex = -1;
  }

  applySuggestion(suggestion: string): void {
    this.searchQuery = suggestion;
    this.filterCustomer();
    this.suggestedCustomers = [];
    this.selectedSuggestionIndex = -1;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (!target.closest('.search-container')) {
      this.suggestedCustomers = [];
      this.selectedSuggestionIndex = -1;
    }
  }

  deleteCustomer(customerId: number): void {
    this.customerService.deleteCustomer(customerId).subscribe({
      next: () => {
        this.customers = this.customers.filter((s) => s.id !== customerId);
        this.filteredCustomers = this.filteredCustomers.filter(
          (s) => s.id !== customerId
        );
        this.toastr.success('Customer deleted successfully.', 'Success');
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        this.toastr.error('Failed to delete customer:', 'Error');
        alert('Failed to delete customer. Please try again later.');
      },
    });
  }

  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.suggestedCustomers.length > 0) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex + 1) % this.suggestedCustomers.length;
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex - 1 + this.suggestedCustomers.length) %
          this.suggestedCustomers.length;
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (this.selectedSuggestionIndex >= 0) {
          this.applySuggestion(
            this.suggestedCustomers[this.selectedSuggestionIndex]
          );
        }
      }
    }
  }
}
