import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {noWhitespaceValidator} from '../../public/register-user/register-user.component';
import {ProductService} from '../../../endpoints/product-endpoints/product.service';
import {Product} from '../../../models/productDto';
import {Facility, Machine} from '../facility/facilityVM';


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
  facilityChosen:boolean=false;

  private apiUrl = 'http://localhost:7000/api/Product';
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
      materialID: ['', [Validators.required, noWhitespaceValidator]],
      productName: ['', [Validators.required, noWhitespaceValidator]],
      productDescription: ['', [Validators.required, noWhitespaceValidator]],
      productImages: ['', [Validators.required, noWhitespaceValidator]],
      unitPrice: ['', [Validators.required]],
      process: ['', [Validators.required, noWhitespaceValidator]],
      category: ['', [Validators.required, noWhitespaceValidator]],
      machineID: ['', [Validators.required, noWhitespaceValidator]],
      facilityID: ['', [Validators.required, noWhitespaceValidator]],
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

    this.http.get<Material>.get(this.materialApi).subscribe({})

  }


  addProduct(): void {
    console.log(this.productForm.value);
    this.product= this.productForm.value;
    console.log(this.product);
  }

  goBack(): void {
    //this.router.navigate(['/facility']);
  }
  test(event: Event): void
  {
    console.log(this.productForm.get('facilityID')?.value);
    console.log('triggered');
    this.http.get<Facility[]>(this.facilityApi).subscribe({
      next: (data) => {
        this.facilites=data;
        console.log(this.facilites);
      },
      error: (error) => {
        console.log(error);
      }
    })

    this.facilityChosen = true;

    this.http.get<Machine[]>(this.machineApi+`/${this.productForm.get('facilityID')?.value}`).subscribe({
      next: (data) => {
        // Check if `data` is a single object and convert it to an array
        if (!Array.isArray(data)) {
          this.machines = [data]; // Wrap the object in an array
        } else {
          this.machines = data; // It's already an array
        }
        console.log(this.machines);
      },
      error: (error: any): void => {
        console.log(error);
      }
    });
  }
}
