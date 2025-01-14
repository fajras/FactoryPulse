import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {noWhitespaceValidator} from '../../public/register-user/register-user.component';

@Component({
  selector: 'app-admin-product-add',
  standalone: false,

  templateUrl: './admin-product-add.component.html',
  styleUrl: './admin-product-add.component.css'
})
export class AdminProductAddComponent implements OnInit {

  productForm!: FormGroup;

  private apiUrl = 'http://localhost:7000/api/Product';
  private locationApi = 'http://localhost:7000/api/location';

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void
  {
    this.productForm = this.fb.group({
      materialID: ['', [Validators.required, noWhitespaceValidator]],
      productName: ['', [Validators.required,noWhitespaceValidator]],
      productDescription:['', [Validators.required,noWhitespaceValidator]],
      productImages: ['', [Validators.required,noWhitespaceValidator]],
      unitPrice: ['', [Validators.required,noWhitespaceValidator]],
      process: ['', [Validators.required,noWhitespaceValidator]],
      category: ['', [Validators.required,noWhitespaceValidator]],
      machineID: ['', [Validators.required,noWhitespaceValidator]],
    });
  }


  addProduct(): void {

  }

  goBack(): void {
    //this.router.navigate(['/facility']);
  }
}
