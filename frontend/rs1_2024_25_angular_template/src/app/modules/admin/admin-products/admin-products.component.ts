import {Component, HostListener, OnInit} from '@angular/core';
import {User} from '../../../models/user.model';
import {AuthService} from '../../../services/auth-services/auth.service';
import {ToastrService} from 'ngx-toastr';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {Product} from '../../../models/productDto';
import {debounceTime} from 'rxjs';
import {Router} from '@angular/router';
import {AudioService} from '../../../services/Audio-service/audio-service.service';
import {ProductService} from '../../../endpoints/product-endpoints/product.service';
import {Base64HandlerService} from '../../../services/Base64Handler-service/base64-handler.service';
import {OwlOptions} from 'ngx-owl-carousel-o';


@Component({
  selector: 'app-admin-products',
  standalone: false,

  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.css',
  animations: []


})
export class AdminProductsComponent implements OnInit {
  products: Product[] = [];
  filterProducts: Product[] = [];
  suggestedProducts: string[] = [];
  productImages:string = '';
  selectedSuggestionIndex: number = -1;
  isDarkMode: boolean = false;
  test: string = 'test';


  searchQuery: string = '';
  user?: User;
  currentStep = 1;

  constructor(
    private authService: AuthService,
    private router: Router,
    public base64Handler: Base64HandlerService,
    private toastr: ToastrService,
    public  themeService: ThemeService,
    private audioService: AudioService,
    private productService: ProductService,
  ) {}

  ngOnInit(): void {

    this.slides[0] = {
      id:0,
      src:'../../../assets/img/bodyBack.png',
      title: "aaaaaaaaaaaa"
    };
    this.slides[1] = {
      id:1,
      src: '../../../assets/img/upload-image.png',
      title: "bbbbbbbbbbbbb"
    };
    this.slides[2] = {
      id:3,
      src: '../../../assets/img/bodyBack2.png',
      title: "cccccccccccc"
    };

    this.themeService.darkMode$.subscribe((mode) => {
      this.isDarkMode = mode;
    });

    this.loadProducts();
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

  loadProducts(): void {
   this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data.sort((a:Product, b:Product) =>
          a.productName.localeCompare(b.productName)
        );
        this.productImages='data:image/png;base64,'+this.products[0].productImages[0];
        this.filterProducts = [...this.products];
        this.selectedSuggestionIndex = -1;
      },
      error: (err) => {
        console.error('Failed to load products:', err);
      }
    });

  }
  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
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
      next: () => {
        this.products = this.products.filter(s => s.productID !== productID);
        this.filterProducts = this.filterProducts.filter(s => s.productID !== productID);
        this.audioService.playNotificationAudio();
        this.toastr.success('Product deleted successfully.', 'Success');
      },
      error: (err) => {
        this.audioService.playNotificationAudio();
        this.toastr.error('Failed to delete product.', 'Error');
      },
    });
  }


  updateProduct(product: Product): void {
    this.productService.updateProduct(product.productID, product)
      .pipe(
        debounceTime(300),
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

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      }
    },
    nav: true
  }
}
