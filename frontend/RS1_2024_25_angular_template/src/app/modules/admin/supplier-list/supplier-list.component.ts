import { Component, HostListener } from '@angular/core';
import { User } from '../../../models/user.model';
import { AuthService } from '../../../services/auth-services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ThemeService } from '../../../services/Theme-service/theme.service';
import { SupplierService } from '../../../endpoints/supplier-endpoints/supplier.service';
import { Supplier } from '../../../models/supplier.model';
import { MyPagedRequest } from '../../../helper/my-paged-request';
import { AudioService } from '../../../services/Audio-service/audio-service.service';
import { Subject } from 'rxjs';
import { debounceTime, map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
export interface Location {
  locationID: number;
  country: string;
  city: string;
}
@Component({
  selector: 'app-supplier-list',
  templateUrl: './supplier-list.component.html',
  styleUrls: ['./supplier-list.component.css'],
  standalone: false,
})
export class SupplierListComponent {
  user?: User;
  suppliers: Supplier[] = [];
  filteredSuppliers: Supplier[] = [];
  suggestedSuppliers: string[] = [];
  searchQuery: string = '';
  currentStep = 1;
  selectedSuggestionIndex: number = -1;
  searchSubject = new Subject<string>();

  pageNumber: number = 1;
  totalPages: number = 0;
  totalItems: number = 0;
  pages: number[] = [];

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService,
    public themeService: ThemeService,
    private supplierService: SupplierService,
    private audioService: AudioService,
    private http: HttpClient
  ) {}
  isDarkMode: boolean = false;
  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
    });
    this.searchSubject
      .pipe(
        debounceTime(300),
        map((text) => text.toLowerCase())
      )
      .subscribe((query) => {
        this.applyFilters(query);
      });
    this.loadSuppliers();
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
  loadSuppliers(page: number = 1, pageSize: number = 10): void {
    const request: MyPagedRequest = { pageNumber: page, pageSize: pageSize };
    this.supplierService.getSuppliers(request).subscribe({
      next: (data) => {
        this.suppliers = data.dataItems.sort((a, b) =>
          a.supplierName.localeCompare(b.supplierName)
        );
        this.filteredSuppliers = [...this.suppliers];
        this.totalItems = data.totalCount;
        this.totalPages = Math.ceil(this.totalItems / pageSize);
        this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
        this.selectedSuggestionIndex = -1;
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to load suppliers:', err);
      },
    });
  }
  loadPage(event: Event) {
    console.log((event.target as HTMLSelectElement).value);
    this.pageNumber = parseInt((event.target as HTMLSelectElement).value, 10);
    this.loadSuppliers();
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
  }
  editSupplier(supplierId: number): void {
    this.router.navigate(['admin/supplier-edit', supplierId]);
  }

  onSearchChange(): void {
    this.searchSubject.next(this.searchQuery);
  }

  applyFilters(query: string): void {
    const normalizedQuery = query.toLowerCase();

    this.filteredSuppliers = this.suppliers.filter((supplier) => {
      const matchesText =
        !normalizedQuery ||
        supplier.supplierName.toLowerCase().includes(normalizedQuery) ||
        supplier.firstName.toLowerCase().includes(normalizedQuery);

      return matchesText;
    });

    this.suggestedSuppliers = this.filteredSuppliers
      .map((s) => s.supplierName)
      .slice(0, 5);

    this.selectedSuggestionIndex = -1;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (!target.closest('.search-container')) {
      this.suggestedSuppliers = [];
      this.selectedSuggestionIndex = -1;
    }
  }

  deleteSupplier(supplierId: number): void {
    this.supplierService.deleteSupplier(supplierId).subscribe({
      next: () => {
        this.suppliers = this.suppliers.filter((s) => s.id !== supplierId);
        this.filteredSuppliers = this.filteredSuppliers.filter(
          (s) => s.id !== supplierId
        );
        this.toastr.success('Supplier deleted successfully.', 'Success');
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        this.toastr.error('Failed to delete supplier:', 'Error');
        alert('Failed to delete supplier. Please try again later.');
      },
    });
  }
  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.suggestedSuppliers.length > 0) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex + 1) % this.suggestedSuppliers.length;
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex - 1 + this.suggestedSuppliers.length) %
          this.suggestedSuppliers.length;
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (this.selectedSuggestionIndex >= 0) {
          this.applyFilters(
            this.suggestedSuppliers[this.selectedSuggestionIndex]
          );
        }
      }
    }
  }
}
