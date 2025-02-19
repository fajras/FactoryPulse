import {Component, HostListener, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ToastrService} from 'ngx-toastr';
import {Location} from '../facility/facilityVM';
import {User} from '../../../models/user.model';
import {AuthService} from '../../../services/auth-services/auth.service';
import {Router} from '@angular/router';
import {ThemeService} from '../../../services/Theme-service/theme.service';

@Component({
    selector: 'app-admin-storage',
    templateUrl: './admin-storage.component.html',
    styleUrl: './admin-storage.component.css',
    standalone: false
})
export class AdminStorageComponent  implements OnInit {
  materials: Material[] = [];
  filteredMaterials: Material[] = [];
  searchQuery: string = '';
  private apiUrl = 'http://localhost:7000/material';
  isDarkMode: boolean = false;
  suggestedMaterials: string[] = [];
  selectedSuggestionIndex: number = -1;
  user?: User;
  currentStep = 1;
  constructor(private http: HttpClient, private toastr: ToastrService,  private authService: AuthService,  private router: Router,
              public themeService: ThemeService) {}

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


  loadMaterials(): void {
    this.http.get<Material[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.materials = data;
        this.filteredMaterials = [...this.materials];
        this.selectedSuggestionIndex = -1;
      },
      error: (err) => {
        console.error('Failed to load materials:', err);
        this.toastr.error('Failed to load materials.', 'Error');
      },
    });
  }
  onLogout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/');
  }

  goBack(): void {
    if (this.currentStep === 1) {
      this.router.navigate(['/landing-page']);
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

    if (
      !target.closest('.search-container')
    ) {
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
    const url = `${this.apiUrl}/${material.materialID}/quantity`;
    const payload = { quantityAvailable: material.quantityAvailable };

    console.log('Updating Quantity:', { url, payload });

    this.http.put(url, payload).subscribe({
      next: () => {
        this.toastr.success('Quantity updated successfully!', 'Success');
      },
      error: (err) => {
        console.error('Failed to update quantity:', err);
        this.toastr.error('Failed to update quantity.', 'Error');
      },
    });
  }


  deleteMaterial(materialID: number): void {
    this.http.delete(`${this.apiUrl}/${materialID}`).subscribe({
      next: () => {
        this.materials = this.materials.filter((m) => m.materialID !== materialID);
        this.filteredMaterials = this.filteredMaterials.filter(
          (m) => m.materialID !== materialID
        );
        this.toastr.success('Material deleted successfully!', 'Success');
      },
      error: (err) => {
        console.error('Failed to delete material:', err);
        this.toastr.error('Failed to delete material.', 'Error');
      },
    });
  }

  openAddMaterialForm(): void {
    // Add logic to open a modal or redirect to add material form
    console.log('Open add material form');
  }

  getQuantityClass(quantity: number, reorderLevel: number): string {
    if (quantity <= reorderLevel) return 'critical'; // Red
    if (quantity <= reorderLevel + 50) return 'low'; // Orange
    if (quantity <= reorderLevel + 100) return 'warning'; // Yellow
    return 'normal'; // Green
  }


  showAddMaterialForm: boolean = false;
  newMaterial: Material = {
    materialID: 0,
    materialName: '',
    unitOfMeasure: '',
    quantityAvailable: 0,
    reorderLevel:0,
    status: false,
  };

  toggleAddMaterialForm(): void {
    this.showAddMaterialForm = !this.showAddMaterialForm;
  }

  addMaterial(): void {
    this.http.post<Material>(this.apiUrl, this.newMaterial).subscribe({
      next: (data) => {
        this.materials.push(data);
        this.filteredMaterials.push(data);
        this.toastr.success('Material added successfully!', 'Success');
        this.showAddMaterialForm = false; // Hide form after submission
        this.newMaterial = { materialID: 0, materialName: '', unitOfMeasure: '', quantityAvailable: 0, reorderLevel:0, status: false }; // Reset form
      },
      error: (err) => {
        console.error('Failed to add material:', err);
        this.toastr.error('Failed to add material.', 'Error');
      },
    });
  }
}
interface Material {
  materialID: number;
  materialName: string;
  unitOfMeasure: string;
  quantityAvailable: number;
  reorderLevel:number;
  status: boolean;
}




