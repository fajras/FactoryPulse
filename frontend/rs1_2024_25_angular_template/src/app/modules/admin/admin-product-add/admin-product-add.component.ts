import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {noWhitespaceValidator} from '../../public/register-user/register-user.component';
import {ProductService} from '../../../endpoints/product-endpoints/product.service';
import {Product} from '../../../models/productDto';
import {
  Facility,
  FacilityEndpointService,
  Machine
} from '../../../endpoints/facility-endpoint/facility-endpoint.service';
import {Base64HandlerService} from '../../../services/Base64Handler-service/base64-handler.service';
import {Material} from '../../../models/MaterialDto';
import {AudioService} from '../../../services/Audio-service/audio.service';
import {StorageEndpointService} from '../../../endpoints/storage-endpoints/storage-endpoint.service';

@Component({
  selector: 'app-admin-product-add',
  templateUrl: './admin-product-add.component.html',
  styleUrls: ['./admin-product-add.component.css'],
  standalone: false
})
export class AdminProductAddComponent implements OnInit {

  productForm!: FormGroup;
  machines: Machine[] = [];
  facilites: Facility[] = [];
  materials: Material[] = [];
  productImages: string[] = [];
  selectedFileName: string = '';

  private facilityApi = 'http://localhost:7000/Facilities';

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService,
    private fb: FormBuilder,
    private productService: ProductService,
    private base64Handler: Base64HandlerService,
    private audioService: AudioService,
    private storeageService: StorageEndpointService,
    private facilityService: FacilityEndpointService
  ) {
  }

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
      facilityID: ['', [Validators.required]]
    });
    this.getData();
  }

  addProduct(): void {
    this.audioService.playClickAudio();

    const product: Product = {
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
      facilityID: this.productForm.get('facilityID')?.value
    };

    this.productService.createProduct(product).subscribe({
      next: () => {
        this.audioService.playNotificationAudio();
        this.toastr.success('Product Added: ' + product.productName);
        this.router.navigate(['admin/admin-products']);
      },
      error: error => {
        this.audioService.playNotificationAudio();
        this.toastr.error('Failed to add product: ' + error.message);
      }
    });
  }

  async ConvertImagesForUpload(event: Event): Promise<void> {
    this.productImages = await this.base64Handler.ConvertArrayToBase64(event);
  }

  goBack(): void {
    this.router.navigate(['admin/admin-products']);
  }

  getData(): void {
    this.facilityService.getFacilities({pageNumber: 1, pageSize: 9999}).subscribe({
      next: (data) => {
        this.facilites = data.dataItems;
      },
      error: (err) => {
        this.audioService.playErrorAudio();
        this.toastr.error('Failed to load facilities.', 'Error');
      },
    });

    this.storeageService.getMaterials({pageNumber: 1, pageSize: 9999}).subscribe({
      next: (data) => {
        this.materials = data.dataItems;
      },
      error: (err) => {
        this.audioService.playErrorAudio();
        this.toastr.error('Failed to load materials.', 'Error');
      },
    });

    this.loadMachines();
  }

  loadMachines(): void {
    const facilityId = this.productForm.get('facilityID')?.value;
    if (facilityId) {
      this.facilityService
        .getMachinesByFacility(facilityId)
        .subscribe({
          next: (data) => {
            this.machines = data;
          },
          error: (err) => {
            this.audioService.playErrorAudio();
            this.toastr.error('Failed to load machines.', 'Error');
          },
        });
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFileName = input.files.length > 1 ? 'Multiple files' : input.files[0].name;
    }
  }
}
