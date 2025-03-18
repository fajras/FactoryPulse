import { Component, HostListener } from '@angular/core';
import { User } from '../../../models/user.model';
import { AuthService } from '../../../services/auth-services/auth.service';
import { Router } from '@angular/router';
import {ToastrService} from 'ngx-toastr';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {SupplierService} from '../../../endpoints/supplier-endpoints/supplier.service';
import {Supplier} from '../../../models/supplier.model';

@Component({
    selector: 'app-supplier-list',
    templateUrl: './supplier-list.component.html',
    styleUrls: ['./supplier-list.component.css'],
    standalone: false
})
export class SupplierListComponent {
  user?: User;
  suppliers: Supplier[] = [];
  filteredSuppliers: Supplier[] = [];
  suggestedSuppliers: string[] = [];
  searchQuery: string = '';
  currentStep = 1;
  selectedSuggestionIndex: number = -1;


  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService,
    public themeService:ThemeService,
    private supplierService:SupplierService
  ) {}
  isDarkMode: boolean = false;
  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode:boolean) => {
      this.isDarkMode = mode;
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
    this.authService.logout();
    this.router.navigateByUrl('/');
  }

  goBack(): void {
    if (this.currentStep === 1) {
      this.router.navigate(['admin/dashboard']);
    }
  }

  loadSuppliers(): void {
    this.supplierService.getSuppliers().subscribe({
      next: (data) => {
        this.suppliers = data.sort((a, b) =>
          a.supplierName.localeCompare(b.supplierName)
        );
        this.filteredSuppliers = [...this.suppliers];
        this.selectedSuggestionIndex = -1;
      },
      error: (err) => {
        console.error('Failed to load suppliers:', err);
      },
    });
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
  }
  editSupplier(supplierId: number): void {
    this.router.navigate(['admin/supplier-edit', supplierId]);
  }

  filterSuppliers(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredSuppliers = this.suppliers.filter((supplier) =>
      supplier.supplierName.toLowerCase().includes(query)
    );

    this.suggestedSuppliers = this.filteredSuppliers
      .map((supplier) => supplier.supplierName)
      .slice(0, 5);
    this.selectedSuggestionIndex = -1;
  }

  applySuggestion(suggestion: string): void {
    this.searchQuery = suggestion;
    this.filterSuppliers();
    this.suggestedSuppliers = [];
    this.selectedSuggestionIndex = -1;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (
      !target.closest('.search-container')
    ) {
      this.suggestedSuppliers = [];
      this.selectedSuggestionIndex = -1;
    }
  }


  deleteSupplier(supplierId: number): void {
    this.supplierService.deleteSupplier(supplierId).subscribe({
        next: () => {
          this.suppliers = this.suppliers.filter(s => s.id !== supplierId);
          this.filteredSuppliers = this.filteredSuppliers.filter(s => s.id !== supplierId);
          this.toastr.success('Supplier deleted successfully.', 'Success');
        },
        error: (err) => {
          this.toastr.error('Failed to delete supplier:', 'Error');
          alert('Failed to delete supplier. Please try again later.');
        }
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
          this.applySuggestion(
            this.suggestedSuppliers[this.selectedSuggestionIndex]
          );
        }
      }
    }
  }


}
