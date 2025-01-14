import { Component } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';
import {FormBuilder} from '@angular/forms';

@Component({
  selector: 'app-admin-product-add',
  standalone: false,

  templateUrl: './admin-product-add.component.html',
  styleUrl: './admin-product-add.component.css'
})
export class AdminProductAddComponent {
  facility = {
    facilityName: '',
    numberOfWorkers: 0,
    numberOfOperations: 0,
    locationID: 0,
  };

  private apiUrl = 'http://localhost:7000/api/Product';
  private locationApi = 'http://localhost:7000/api/location';

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
  }


  addProduct(): void {

  }

  goBack(): void {
    //this.router.navigate(['/facility']);
  }
}
