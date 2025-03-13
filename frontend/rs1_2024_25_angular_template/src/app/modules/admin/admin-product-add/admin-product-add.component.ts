import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {noWhitespaceValidator} from '../../public/register-user/register-user.component';
import {ProductService} from '../../../endpoints/product-endpoints/product.service';
import {Product} from '../../../models/productDto';
import {Facility, Machine} from '../../../endpoints/facility-endpoint/facility-endpoint.service';
import {Base64HandlerService} from '../../../services/Base64Handler-service/base64-handler.service';
import {Material} from '../../../models/MaterialDto';
import {AudioService} from '../../../services/Audio-service/audio-service.service';


@Component({
  selector: 'app-admin-product-add',
  standalone: false,

  templateUrl: './admin-product-add.component.html',
  styleUrl: './admin-product-add.component.css'
})
export class AdminProductAddComponent implements OnInit {

  productForm!: FormGroup;
  machines?: Machine[] = [];
  facilites?: Facility[] = [];
  materials?: Material[] = [];
  productImages: string[] = [];
  selectedFileName: string = '';

  private machineApi = 'http://localhost:7000/machines';
  private facilityApi = 'http://localhost:7000/Facilities';
  private materialApi = 'http://localhost:7000/Material';

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService,
    private fb: FormBuilder,
    private productService: ProductService,
    private base64Handler: Base64HandlerService,
    private audioService: AudioService
  ) {
  }

  product?: Product;

  ngOnInit(): void {
    this.productForm = this.fb.group({
      materialID: ['', [Validators.required]],
      productName: ['', [Validators.required, noWhitespaceValidator]],
      productDescription: ['', [Validators.required, noWhitespaceValidator]],
      productImages: ['', [Validators.required]],
      unitPrice: ['', [Validators.required]],
      process: ['', [Validators.required, noWhitespaceValidator]],
      category: ['', [Validators.required, noWhitespaceValidator]],
      machineID: ['', [Validators.required]],
      facilityID: ['', [Validators.required]],
    });
    this.getData();
  }


  addProduct(): void {
    this.audioService.playClickAudio();
    this.product = {
      materialID: this.productForm.get('materialID')?.value,
      productName: this.productForm.get('productName')?.value,
      productDescription: this.productForm.get('productDescription')?.value,
      productImages: this.productImages,
      unitPrice: this.productForm.get('unitPrice')?.value,
      process: this.productForm.get('process')?.value,
      category: this.productForm.get('category')?.value,
      machineID: this.productForm.get('machineID')?.value,
      productID: 0,
      machineName: null,
      materialName: null,
      facilityID: 0
    };
    console.log(this.product);

    this.productService.createProduct(this.product).subscribe({
      next: (next: Product) => {
        this.audioService.playNotificationAudio();
        this.toastr.success('Product Added: ' + this.product?.productName);
      },
      error: error => {
        this.audioService.playNotificationAudio();
        this.toastr.error('Failed to add product' + error);
      }
    });

    this.router.navigate(['admin/admin-products']);
  }

  async ConvertImagesForUpload(event: Event) {

    this.productImages = await this.base64Handler.ConvertArrayToBase64(event);
    console.log(this.productImages);
  }

  goBack(): void {
    this.router.navigate(['admin/admin-products']);
  }

  getData(): void {

    this.http.get<Facility[]>(this.facilityApi + '?AddAuth=true').subscribe({
      next: (data) => {
        this.facilites = data;
      },
      error: (error) => {
      }
    });

    this.http.get<Material[]>(this.materialApi + '?AddAuth=true').subscribe({
      next: (data) => {
        // Check if `data` is a single object and convert it to an array
        if (!Array.isArray(data)) {
          this.materials = [data]; // Wrap the object in an array
        } else {
          this.materials = data; // It's already an array
        }
      },
      error: (error: any): void => {
      }
    });
    this.loadMachines();
  }

  loadMachines() {
    if (this.productForm.get('facilityID')?.value != '')
      this.http.get<Machine[]>(this.machineApi + `/${this.productForm.get('facilityID')?.value}?AddAuth=true'`).subscribe({
        next: (data) => {
          // Check if `data` is a single object and convert it to an array
          if (!Array.isArray(data)) {
            this.machines = [data]; // Wrap the object in an array
          } else {
            this.machines = data; // It's already an array
          }
        },
        error: (error: any): void => {
          this.machines = [];
        }
      });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      if(input.files.length > 1)
      {
        this.selectedFileName="Multiple files";
      }
      else
        this.selectedFileName = input.files[0].name;
    }

  }
}


