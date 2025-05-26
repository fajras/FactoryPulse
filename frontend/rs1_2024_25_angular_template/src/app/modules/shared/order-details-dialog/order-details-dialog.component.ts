import {Component, inject, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogActions, MatDialogClose, MatDialogContent} from '@angular/material/dialog';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {AudioService} from '../../../services/Audio-service/audio.service';
import {OrderDetailsEndpointsService} from '../../../endpoints/order-endpoints/order-details-endpoints.service';
import {OrderDetails} from '../../../models/OrderDetailsDto';
import {ToastrService} from 'ngx-toastr';
import {
  MatCell,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderRow,
  MatRow,
  MatTable,
  MatTableModule
} from '@angular/material/table';
import {CurrencyPipe, NgClass, NgIf} from '@angular/common';
import {MatButton} from '@angular/material/button';
import {ProductDescriptionDialogComponent} from '../product-description-dialog/product-description-dialog.component';
import {ProductService} from '../../../endpoints/product-endpoints/product.service';
import {ProductImages} from '../../../models/productImagesDto';
import {Product} from '../../../models/productDto';
import {dialog} from '@material-tailwind/react';

@Component({
  selector: 'app-order-details-dialog',
  standalone: true,
  templateUrl: './order-details-dialog.component.html',
  imports: [
    MatTable,
    NgIf,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatButton,
    CurrencyPipe,
    MatTableModule,
    MatDialogClose,
    MatDialogActions,
    NgClass,
    MatDialogContent,

  ],
  styleUrl: './order-details-dialog.component.css'
})
export class OrderDetailsDialogComponent implements OnInit {
  isDarkMode: boolean = false;
  orderDetails: OrderDetails[] = [];
  displayedColumns: string[] = ['ProductID', 'Quantity', 'UnitPrice', 'Actions']
  productImages: ProductImages[] = [];

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
    });
    this.loadOrderDetails();
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: {
                OrderID: string,
                darkMode: boolean
              },
              private themeService: ThemeService,
              public audioService: AudioService,
              private toastr: ToastrService,
              private orderDetailsEndpoint: OrderDetailsEndpointsService,
              private productEndpoint: ProductService) {
    this.isDarkMode = data.darkMode;
  }

  loadOrderDetails(): void {
    this.orderDetailsEndpoint.getOrderDetails(this.data.OrderID).subscribe(
      {
        next: (response: OrderDetails[]) => {
          this.orderDetails = response;
        },
        error: (error) => {

          this.audioService.playErrorAudio();
          this.toastr.error(error, "ERROR:");
        }
      }
    );
  }

  viewProduct(OrderDetail: OrderDetails) {
    this.productEndpoint.getProduct(OrderDetail.productID).subscribe(
      {
        next: (product: Product) => {
          this.loadImages(product);
          const dialogRef = this.dialog.open(ProductDescriptionDialogComponent, {
            width: '600px',
            data: {images: this.productImages, productName: OrderDetail.product.productName, productDescription: OrderDetail.product.productDescription, darkMode: this.isDarkMode}, // Pass images as data
          });

          dialogRef.afterClosed().subscribe(result => {
            console.log('Dialog closed', result);
          });
        }
      }
    )

  }

  deleteOrderDetail(OrderDetail: OrderDetails) {
    this.orderDetailsEndpoint.deleteOrderDetails(OrderDetail.orderID,OrderDetail.productID).subscribe({
      next: (response) =>
      {
          this.toastr.success(OrderDetail.product.productName + 'deleted succesfully', 'SUCCESS');
          this.audioService.playNotificationAudio();
          this.loadOrderDetails();
      },
      error: (error) => {
          this.toastr.error(error, "ERROR:");
          this.audioService.playErrorAudio();
      }
    })
  }

  loadImages(Product: Product) {
    let images = Product.productImages;
    for (let i = 0; i < images.length; i++) {
      let image: ProductImages = {
        src: 'data:image;base64,' + images[i],
        title: Product.productName,
        alt: Product.productDescription,
        id: String(i + 1),
      };
      this.productImages.push(image);
    }
  }
   protected readonly dialog = inject(MatDialog);
}
