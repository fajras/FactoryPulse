import {Component, inject, Inject, OnInit} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
} from '@angular/material/dialog';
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
  MatTableModule,
} from '@angular/material/table';
import {CurrencyPipe, NgClass, NgIf} from '@angular/common';
import {MatButton} from '@angular/material/button';
import {ProductDescriptionDialogComponent} from '../product-description-dialog/product-description-dialog.component';
import {ProductService} from '../../../endpoints/product-endpoints/product.service';
import {ProductImages} from '../../../models/productImagesDto';
import {Product} from '../../../models/productDto';
import {GoogleMap, MapMarker} from '@angular/google-maps';
import {HttpClient} from '@angular/common/http';
import {LocationDto} from '../../../models/LocationDto';
import {OrderEndpointsService} from '../../../endpoints/order-endpoints/order-endpoints.service';
import {TranslatePipe} from "@ngx-translate/core";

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
    GoogleMap,
    MapMarker,
    TranslatePipe
  ],
  styleUrl: './order-details-dialog.component.css',
})
export class OrderDetailsDialogComponent implements OnInit {
  isDarkMode: boolean = false;
  orderDetails: OrderDetails[] = [];
  displayedColumns: string[] = [
    'ProductID',
    'Quantity',
    'UnitPrice',
    'Actions',
  ];
  productImages: ProductImages[] = [];
  zoom: number = 12;
  center: google.maps.LatLngLiteral = {lat: 40.73061, lng: -73.935242};
  markerPosition: google.maps.LatLngLiteral = {
    lat: 40.73061,
    lng: -73.935242,
  };

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
    });
    this.loadOrderDetails();

    this.geocodeAddress(this.getFullAddress(this.data.Location)).subscribe(
      (res: any) => {
        if (res.status === 'OK') {
          const location = res.results[0].geometry.location;
          this.center = {
            lat: location.lat,
            lng: location.lng,
          };
          this.markerPosition = this.center;
          this.zoom = 14;
        }
      }
    );
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: {
                OrderID: string,
                Location: LocationDto,
                darkMode: boolean
              },
              private http: HttpClient,
              private themeService: ThemeService,
              public audioService: AudioService,
              private toastr: ToastrService,
              private orderDetailsEndpoint: OrderDetailsEndpointsService,
              private productEndpoint: ProductService,
              private orderService: OrderEndpointsService) {
    this.isDarkMode = data.darkMode;
  }

  loadOrderDetails(): void {
    this.orderDetailsEndpoint.getOrderDetails(this.data.OrderID).subscribe(
      {
        next: (response: OrderDetails[]) => {
          this.orderDetails = response;
          if (this.orderDetails.length == 0) {
            this.orderService.deleteOrder(this.data.OrderID).subscribe(
              {
                next: (response) => {
                  this.dialog.closeAll();
                }
              }
            )
          }
        },
        error: (error) => {

          this.audioService.playErrorAudio();
          this.toastr.error(error, "ERROR:");
        }
      }
    );
  }

  viewProduct(OrderDetail: OrderDetails) {
    this.productEndpoint.getProduct(OrderDetail.productID).subscribe({
        next: (product: Product) => {
          this.loadImages(product);
          const dialogRef = this.dialog.open(ProductDescriptionDialogComponent, {
            width: '600px',
            data: {
              images: this.productImages,
              productName: OrderDetail.product.productName,
              productDescription: OrderDetail.product.productDescription,
              darkMode: this.isDarkMode,
            }, // Pass images as data
          });

          dialogRef.afterClosed().subscribe(result => {
          });
        }
      }
    )

  }

  deleteOrderDetail(OrderDetail: OrderDetails) {
    this.orderDetailsEndpoint.deleteOrderDetails(OrderDetail.orderID, OrderDetail.productID).subscribe({
      next: (response) => {
        this.toastr.success(OrderDetail.product.productName + ' deleted succesfully', 'SUCCESS');
        this.audioService.playNotificationAudio();
        this.loadOrderDetails();
      },
      error: (error) => {
        this.toastr.error(error, "ERROR:");
        this.audioService.playErrorAudio();
      }
    });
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

  getFullAddress(dto: LocationDto): string {
    return `${dto.address}, ${dto.city},${dto.stateOrProvince} ,${dto.postalCode}, ${dto.country}`;
  }

  geocodeAddress(address: string) {
    const apiKey = 'AIzaSyC8rcOnibb845KytlHvEBmO4hmnxCTHPm8';
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
      address
    )}&key=${apiKey}`;
    return this.http.get(url);
  }

  protected readonly dialog = inject(MatDialog);
  protected readonly google = google;
}
