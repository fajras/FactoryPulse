import {Component, HostListener, inject, OnInit} from '@angular/core';
import {User} from '../../../models/user.model';
import {AuthService} from '../../../services/auth-services/auth.service';
import {ToastrService} from 'ngx-toastr';
import {Product} from '../../../models/productDto';
import {debounceTime, distinctUntilChanged} from 'rxjs';
import {Router} from '@angular/router';
import {AudioService} from '../../../services/Audio-service/audio.service';
import {ProductService} from '../../../endpoints/product-endpoints/product.service';
import {OwlOptions} from 'ngx-owl-carousel-o';
import {animate, state, style, transition, trigger} from '@angular/animations';
import {Material} from '../../../models/MaterialDto';
import {HttpClient} from '@angular/common/http';
import {Facility, Machine} from '../../../endpoints/facility-endpoint/facility-endpoint.service';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {MatDialog} from '@angular/material/dialog';
import {
  ProductDescriptionDialogComponent
} from '../../shared/product-description-dialog/product-description-dialog.component';


@Component({
  selector: 'app-admin-products',
  standalone: false,

  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.css',
  animations: [
    trigger('fadeInOut', [
      state('void', style({opacity: 0})), // Initial state
      transition(':enter', [
        animate('500ms ease-in', style({opacity: 1})) // Fade in
      ]),
      transition(':leave', [
        animate('500ms ease-out', style({opacity: 0})) // Fade out
      ])
    ])
  ]
})
export class AdminProductsComponent implements OnInit {
  readonly dialog = inject(MatDialog);

  products: Product[] = [];
  filterProducts: Product[] = [];
  suggestedProducts: string[] = [];
  productImages: ProductImages[] = [];
  selectedSuggestionIndex: number = -1;
  isDarkMode: boolean = false;
  test: string = 'test';
  productClicked: boolean = false;
  searchQuery: string = '';
  user?: User;
  pages: number = 0;
  currentPage: number = 1;
  totalCount: number = 0;
  currentStep = 1;
  productClickedObj: Product = {
    productID: 0,
    productDescription: '',
    productName: '',
    productImages: [],
    machineName: '',
    materialName: '',
    machineID: 0,
    category: '',
    process: '',
    materialID: 0,
    unitPrice: 0,
    facilityID: 0
  };

  private materialApi = 'http://localhost:7000/Material';
  private machineApi = 'http://localhost:7000/Machines/facility';
  private facilityApi = 'http://localhost:7000/Facilities';
  facilites: Facility[] = [];
  materials: Material[] = [];
  machines: Machine[] = [];


  public MachinesCache = new Map<number, Machine[]>();
  public TypeProductsCache = new Map<number, string>();

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService,
    public themeService: ThemeService,
    public audioService: AudioService,
    private productService: ProductService,
  ) {
  }

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
    });

    this.loadProducts();
    this.loadMaterials();
    this.loadFacilities();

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
    this.router.navigateByUrl('/');
  }

  goBack(): void {
    if (this.currentStep === 1) {
      this.audioService.playClickAudio();
      this.router.navigate(['/landing-page']);
    }
  }

  loadProducts(_pageNumber: number = 1, _pageSize: number = 5, status: boolean = false): void {
    this.productService.getProducts({Status: status, pageNumber: _pageNumber, pageSize: _pageSize}).subscribe({
      next: (data) => {
        this.products = data.dataItems.sort((a: Product, b: Product) =>
          a.productName.localeCompare(b.productName)
        );
        this.filterProducts = [...this.products];
        this.selectedSuggestionIndex = -1;
        this.pages = data.totalPages;
        this.totalCount = data.totalCount;
        data.dataItems.forEach((product: Product) => {
          this.TypeProductsCache.set(product.productID, 'input');
        });
      },
      error: (err) => {
        console.error('Failed to load products:', err);
      }
    });

  }


  fillProducts(): void {
    const query = this.searchQuery.toLowerCase();
    this.filterProducts = this.products.filter((product) =>
      product.productName.toLowerCase().includes(query)
    );

    this.suggestedProducts = this.filterProducts
      .map((product) => product.productName)
      .slice(0, 5);
    this.selectedSuggestionIndex = -1;
  }

  applySuggestion(suggestion: string): void {
    this.searchQuery = suggestion;
    this.fillProducts();
    this.suggestedProducts = [];
    this.selectedSuggestionIndex = -1;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (
      !target.closest('.search-container')
    ) {
      this.suggestedProducts = [];
      this.selectedSuggestionIndex = -1;
    }
  }


  deleteProduct(productID: number): void {
    this.audioService.playClickAudio();
    this.productService.deleteProduct(productID).subscribe({
      next: (data: boolean) => {
        this.products = this.products.filter(s => s.productID !== productID);
        this.filterProducts = this.filterProducts.filter(s => s.productID !== productID);
        this.audioService.playNotificationAudio();
        this.toastr.success('Product deleted successfully.', 'Success');
        this.productClicked = false;
      },
      error: (err) => {
        this.audioService.playNotificationAudio();
        this.toastr.error('Failed to delete product.', 'Error');
      },
    });
  }


  updateProduct(product: Product): void {
    console.log(product);
    this.productService.updateProduct(product.productID, product)
      .pipe(
        debounceTime(300),
        distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr))
      )
      .subscribe({
        next: (response) => {
          console.log('Update response:', response);
          this.audioService.playNotificationAudio();
          this.toastr.success('Product updated successfully!', 'Success');
        },
        error: (err) => {
          this.audioService.playNotificationAudio();
          this.toastr.error('Failed to update product.', 'Error');
        },
      });
  }

  addNewProduct(): void {
    this.audioService.playClickAudio();
    this.router.navigate(['admin/admin-products-add']);
  }

  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.suggestedProducts.length > 0) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex + 1) % this.suggestedProducts.length;
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex - 1 + this.suggestedProducts.length) %
          this.suggestedProducts.length;
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (this.selectedSuggestionIndex >= 0) {
          this.applySuggestion(
            this.suggestedProducts[this.selectedSuggestionIndex]
          );
        }
      }
    }
  }

  loadImages(ProductID: number): void {
    this.productClicked = true;
    console.log("Product Clicked: ", ProductID);
    console.log("Product lenght", this.products.length);
    this.productImages = [];
    let product = this.products.filter(p => p.productID == ProductID)[0];
    this.productClickedObj = product;
    let images = product.productImages;
    for (let i = 0; i < images.length; i++) {
      let image: ProductImages = {
        src: 'data:image;base64,' + images[i],
        title: product.productName,
        alt: product.productDescription,
        id: String(i + 1),
      };
      this.productImages.push(image);
    }
  }

  customOptions: OwlOptions
    = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    navText: ['<<', '>>'],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: this.loadItems(400)
      },
      740: {
        items: this.loadItems(740)
      },
      940: {
        items: this.loadItems(940)
      }
    },
    nav: true
  }

  loadItems(pixels: number): number {
    if (this.productImages.length > 1) {
      if (pixels == 400) {
        return 2;
      }
      if (pixels == 740) {
        if (this.productImages.length >= 3)
          return 3;
      }
      if (pixels == 940) {
        if (this.productImages.length >= 4)
          return this.productImages.length;
      }
    }
    return 1;
  }

  loadMaterials() {
    this.http.get<Material[]>(this.materialApi + '?AddAuth=true').subscribe({
      next: (data: Material[]) => {
        // Check if `data` is a single object and convert it to an array
        this.materials = data; // Wrap the object in an array
      },
      error: (error: any): void => {
      }
    });
  }

  loadFacilities(): void {
    this.http.get<Facility[]>(this.facilityApi + '?AddAuth=true').subscribe({
      next: (data) => {
        this.facilites = data;
      },
      error: (error) => {
      }
    });
  }

  loadMachines(facilityID: number): void {
    this.http.get<Machine[]>(this.machineApi + `/${facilityID}?AddAuth=true'`).subscribe({
      next: (data) => {
        // Check if `data` is a single object and convert it to an array
        if (!Array.isArray(data)) {
          //this.machines = [data]; // Wrap the object in an array
          this.MachinesCache.set(facilityID, [data]);
        } else {
          //this.machines = data; // It's already an array
          this.MachinesCache.set(facilityID, data);
        }
      },
      error: (error: any): void => {
        this.machines = [];
      }
    });
  }

  openDialog(productImages: ProductImages[], productName: string, productDescription: string, darkMode: boolean) {
    const dialogRef = this.dialog.open(ProductDescriptionDialogComponent, {
      width: '600px',
      data: {images: productImages, productName: productName, productDescription: productDescription, darkMode}, // Pass images as data
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog closed', result);
    });
  }

}

export interface ProductImages {
  src: string;
  id: string;
  alt: string;
  title: string;
}
