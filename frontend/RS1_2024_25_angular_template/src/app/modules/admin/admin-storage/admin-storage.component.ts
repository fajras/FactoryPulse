import { Component, HostListener, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { User } from '../../../models/user.model';
import { AuthService } from '../../../services/auth-services/auth.service';
import { Router } from '@angular/router';
import { StorageEndpointService } from '../../../endpoints/storage-endpoints/storage-endpoint.service';
import { ThemeService } from '../../../services/Theme-service/theme.service';
import { MyPagedRequest } from '../../../helper/my-paged-request';
import { AudioService } from '../../../services/Audio-service/audio-service.service';

export interface Material {
  materialID: number;
  materialName: string;
  unitOfMeasure: string;
  quantityAvailable: number;
  reorderLevel: number;
  status: boolean;
}

@Component({
  selector: 'app-admin-storage',
  templateUrl: './admin-storage.component.html',
  styleUrl: './admin-storage.component.css',
  standalone: false,
})
export class AdminStorageComponent implements OnInit {
  materials: Material[] = [];
  filteredMaterials: Material[] = [];
  searchQuery: string = '';
  private apiUrl = 'http://localhost:7000/material';
  isDarkMode: boolean = false;
  suggestedMaterials: string[] = [];
  selectedSuggestionIndex: number = -1;
  user?: User;
  currentStep = 1;
  showAddMaterialForm: boolean = false;

  pageNumber: number = 1;
  totalPages: number = 0;
  totalItems: number = 0;
  pages: number[] = [];

  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private authService: AuthService,
    private router: Router,
    public themeService: ThemeService,
    private storeageService: StorageEndpointService,
    private audioService: AudioService
  ) {}

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode) => {
      this.isDarkMode = mode;
    });

    this.loadMaterials();
    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
  }

  applySuggestion(suggestion: string): void {
    this.searchQuery = suggestion;
    this.filterMaterials();
    this.suggestedMaterials = [];
    this.selectedSuggestionIndex = -1;
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
  }

  loadMaterials(page: number = 1, pageSize: number = 10): void {
    const request: MyPagedRequest = { pageNumber: page, pageSize: pageSize };
    this.storeageService.getMaterials(request).subscribe({
      next: (data) => {
        this.materials = data.dataItems.sort((a, b) =>
          a.materialName.localeCompare(b.materialName)
        );
        this.filteredMaterials = [...this.materials];
        this.totalItems = data.totalCount;
        this.totalPages = Math.ceil(this.totalItems / pageSize);
        this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
        this.selectedSuggestionIndex = -1;
      },
      error: (err) => {
        this.audioService.playErrorAudio();
        console.error('Failed to load materials:', err);
        this.toastr.error('Failed to load materials.', 'Error');
      },
    });
  }
  loadPage(event: Event) {
    console.log((event.target as HTMLSelectElement).value);
    this.pageNumber = parseInt((event.target as HTMLSelectElement).value, 10);
    this.loadMaterials();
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

  filterMaterials(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredMaterials = this.materials.filter((materials) =>
      materials.materialName.toLowerCase().includes(query)
    );

    this.suggestedMaterials = this.filteredMaterials
      .map((materials) => materials.materialName)
      .slice(0, 5);
    this.selectedSuggestionIndex = -1;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (!target.closest('.search-container')) {
      this.suggestedMaterials = [];
      this.selectedSuggestionIndex = -1;
    }
  }

  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.suggestedMaterials.length > 0) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex + 1) % this.suggestedMaterials.length;
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex - 1 + this.suggestedMaterials.length) %
          this.suggestedMaterials.length;
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (this.selectedSuggestionIndex >= 0) {
          this.applySuggestion(
            this.suggestedMaterials[this.selectedSuggestionIndex]
          );
        }
      }
    }
  }

  updateQuantity(material: Material): void {
    this.storeageService
      .updateMaterialQuantity(material.materialID, material.quantityAvailable)
      .subscribe({
        next: () => {
          this.toastr.success('Quantity updated successfully!', 'Success');
        },
        error: (err) => {
          this.audioService.playErrorAudio();
          console.error('Failed to update quantity:', err);
          this.toastr.error('Failed to update quantity.', 'Error');
        },
      });
  }

  deleteMaterial(materialID: number): void {
    this.storeageService.deleteMaterial(materialID).subscribe({
      next: () => {
        this.materials = this.materials.filter(
          (m) => m.materialID !== materialID
        );
        this.filteredMaterials = this.filteredMaterials.filter(
          (m) => m.materialID !== materialID
        );
        this.toastr.success('Material deleted successfully!', 'Success');
      },
      error: (err) => {
        this.audioService.playErrorAudio();
        console.error('Failed to delete material:', err);
        this.toastr.error('Failed to delete material.', 'Error');
      },
    });
  }

  getQuantityClass(quantity: number, reorderLevel: number): string {
    if (quantity <= reorderLevel) return 'critical'; // Red
    if (quantity <= reorderLevel + 50) return 'low'; // Orange
    if (quantity <= reorderLevel + 100) return 'warning'; // Yellow
    return 'normal'; // Green
  }

  toggleAddMaterialForm(): void {
    this.showAddMaterialForm = !this.showAddMaterialForm;
  }

  newMaterial: Material = {
    materialID: 0,
    materialName: '',
    unitOfMeasure: '',
    quantityAvailable: 0,
    reorderLevel: 0,
    status: false,
  };

  addMaterial(): void {
    this.storeageService.createMaterial(this.newMaterial).subscribe({
      next: (data) => {
        this.materials.push(data);
        this.filteredMaterials.push(data);
        this.toastr.success('Material added successfully!', 'Success');
        this.showAddMaterialForm = false;
        this.newMaterial = {
          materialID: 0,
          materialName: '',
          unitOfMeasure: '',
          quantityAvailable: 0,
          reorderLevel: 0,
          status: false,
        };
      },
      error: (err) => {
        this.audioService.playErrorAudio();
        console.error('Failed to add material:', err);
        this.toastr.error('Failed to add material.', 'Error');
      },
    });
  }
}
