import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {noWhitespaceValidator} from '../../public/register-user/register-user.component';
import {ProductService} from '../../../endpoints/product-endpoints/product.service';
import {Product} from '../../../models/productDto';
import {Facility, Machine} from '../../../endpoints/facility-endpoint/facility-endpoint.service';



@Component({
  selector: 'app-admin-product-add',
  standalone: false,

  templateUrl: './admin-product-add.component.html',
  styleUrl: './admin-product-add.component.css'
})
export class AdminProductAddComponent implements OnInit {

  productForm!: FormGroup;
  machines?:Machine[]=[];
  facilites?:Facility[]=[];
  materials?:Material[]=[];
  facilityChosen:boolean=false;
  testFileVar: string='';

  private productApi = 'http://localhost:7000/api/Product';
  private locationApi = 'http://localhost:7000/api/location';
  private machineApi = 'http://localhost:7000/machines';
  private facilityApi ='http://localhost:7000/Facilities';
  private materialApi = 'http://localhost:7000/Material';

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService,
    private fb: FormBuilder,
    private productService: ProductService,
  ) {}

  product?:Product;

  ngOnInit(): void {
    this.productForm = this.fb.group({
      materialID: ['', [Validators.required]],
      productName: ['', [Validators.required, noWhitespaceValidator]],
      productDescription: ['', [Validators.required, noWhitespaceValidator]],
      productImages: ['', [Validators.required, noWhitespaceValidator]],
      unitPrice: ['', [Validators.required]],
      process: ['', [Validators.required, noWhitespaceValidator]],
      category: ['', [Validators.required, noWhitespaceValidator]],
      machineID: ['', [Validators.required]],
      facilityID: ['', [Validators.required]],
    });

    console.log(this.productForm.get('facilityID')?.value);

    this.http.get<Facility[]>(this.facilityApi).subscribe({
      next: (data) => {
        this.facilites=data;
        console.log(this.facilites);
      },
      error: (error) => {
        console.log(error);
      }
    })

    this.http.get<Machine[]>(this.machineApi+`/${this.productForm.get('facilityID')?.value}`).subscribe({
      next: (data): void => {
        console.log(data);
      },
      error: (error: any): void => {
        console.log(error);
      }
    });

    this.http.get<Material[]>(this.materialApi).subscribe({
      next: (data) => {
        // Check if `data` is a single object and convert it to an array
        if (!Array.isArray(data)) {
          this.materials = [data]; // Wrap the object in an array
        } else {
          this.materials = data; // It's already an array
        }
        console.log(this.materials);
      },
      error: (error: any): void => {
        console.log(error);
      }
    });
  }


  addProduct(): void {
    this.product= {
      ArrayIndex: 0,
      materialID: this.productForm.get('materialID')?.value,
      productName: this.productForm.get('productName')?.value,
      productDescription: this.productForm.get('productDescription')?.value,
      productImages: this.testFileVar,
      unitPrice: this.productForm.get('unitPrice')?.value,
      process: this.productForm.get('process')?.value,
      category: this.productForm.get('category')?.value,
      machineID: this.productForm.get('machineID')?.value,
      facilityID: this.productForm.get('facilityID')?.value,
      productID: 0
    };
    console.log(this.product);
    this.http.post<Product>(this.productApi,this.product).subscribe({
    next: (data): void => {
      console.log(data);
    },
    error: (error: any): void => {
      console.log(error);
    }
    })
  }

  goBack(): void {
    this.router.navigate(['/admin-products']);
  }
  getData(): void
  {
    console.log(this.productForm.get('facilityID')?.value);
    console.log('triggered');
    this.http.get<Facility[]>(this.facilityApi).subscribe({
      next: (data) => {
        this.facilites=data;
      },
      error: (error) => {
      }
    })

    this.facilityChosen = true;

    this.http.get<Machine[]>(this.machineApi+`/${this.productForm.get('facilityID')?.value}`).subscribe({
      next: (data) => {
        // Check if `data` is a single object and convert it to an array
        if (!Array.isArray(data)) {
          this.machines = [data]; // Wrap the object in an array
          for(let i=0;i<this.machines.length;i++)
            console.log(this.machines[i]);
        } else {
          this.machines = data; // It's already an array
        }
      },
      error: (error: any): void => {
      }
    });
  }

  async ConvertToBase64(event : Event)
  {
    const input=event.target as HTMLInputElement;
    if (input.files && input.files.length > 0)
    {
      const file=input.files[0];
      console.log(file.arrayBuffer());
      let Base64Array = '';
      let byteArray = new Uint8Array(await file.arrayBuffer());
      for( let i:number=0; i<byteArray.byteLength; i++)
      {
        Base64Array+= String.fromCharCode(byteArray[i]);
      }
      console.log(window.btoa(Base64Array));
      this.testFileVar = window.btoa(Base64Array);
    }
  }
}

export interface Material {
  materialID: number;
  materialName: string;
  unitOfMeasure: string;
  quantityAvailable: number;
  reorderLevel:number;
  status: boolean;
}


