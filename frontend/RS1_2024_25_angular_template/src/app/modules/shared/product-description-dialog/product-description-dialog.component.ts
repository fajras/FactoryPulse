import {Component, Inject, OnInit} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {CarouselModule, OwlOptions} from 'ngx-owl-carousel-o';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {MatButton} from '@angular/material/button';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {AudioService} from '../../../services/Audio-service/audio.service';
import {TranslatePipe} from '@ngx-translate/core';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatError} from '@angular/material/form-field';
import {ProductService} from '../../../endpoints/product-endpoints/product.service';
import {Product} from '../../../models/productDto';
import {debounceTime, distinctUntilChanged} from 'rxjs';
import {ToastrService} from 'ngx-toastr';
import {Base64HandlerService} from '../../../services/Base64Handler-service/base64-handler.service';

@Component({
  selector: 'app-product-description-dialog',
  templateUrl: './product-description-dialog.component.html',
  imports: [
    MatDialogActions,
    CarouselModule,
    MatDialogContent,
    MatDialogTitle,
    NgForOf,
    MatButton,
    MatDialogClose,
    NgClass,
    TranslatePipe,
    MatFormField,
    MatLabel,
    MatInput,
    NgIf,
    ReactiveFormsModule,
    MatError
  ],
  styleUrls: ['./product-description-dialog.component.css']
})
export class ProductDescriptionDialogComponent implements OnInit {
  images: any[];
  isDarkMode: boolean = false;
  isEditMode: boolean = false;
  editForm: FormGroup;
  previewImages: string[] = [];
  product?: Product;
  productImages: string[] = [];
  role: string = '';

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
    });
  }

  constructor(private fb: FormBuilder,
              private productService: ProductService,
              private toastr: ToastrService,
              private base64Handler: Base64HandlerService,
              private dialogRef: MatDialogRef<ProductDescriptionDialogComponent>,
              @Inject(MAT_DIALOG_DATA) public data: {
                images: any[],
                productName: string,
                productDescription: string,
                darkMode: boolean,
                product: Product,
                Role: string,
              },
              public themeService: ThemeService,
              public audioService: AudioService) {
    this.editForm = this.fb.group({
      productDescription: [this.data.productDescription || '', Validators.required]
    });

    this.images = data.images;
    this.isDarkMode = data.darkMode;
    this.product = data.product;
    this.role = data.Role;
  }

  async onImageSelected(event: Event): Promise<void> {
    const files = (event.target as HTMLInputElement).files;
    if (files) {
      this.previewImages = [];
      for (let i = 0; i < files.length; i++) {
        const reader = new FileReader();
        reader.onload = (e: any) => this.previewImages.push(e.target.result);
        reader.readAsDataURL(files[i]);
      }
      this.productImages = await this.base64Handler.ConvertArrayToBase64(event);
    }
  }

  saveChanges(): void {
    if (this.editForm.valid && this.productImages.length > 0) {
      if (this.product != null) {
        this.product.productDescription = this.editForm.value.productDescription;
        this.product.productImages = this.productImages;
        this.productService.updateProduct(this.product.productID, this.product)
          .pipe(
            debounceTime(300),
            distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr))
          )
          .subscribe({
            next: (response) => {
              this.dialogRef.close('Edit');
            },
          });
      }
    } else {
      this.editForm.markAllAsTouched(); // show error if invalid
      this.audioService.playErrorAudio();
      this.toastr.error("You must upload images!", "Error");
    }
  }

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    navText: ['<<', '>>'],
    responsive: {
      0: {items: 1},
      600: {items: 2},
      1000: {items: 3}
    },
    nav: true
  };
}
