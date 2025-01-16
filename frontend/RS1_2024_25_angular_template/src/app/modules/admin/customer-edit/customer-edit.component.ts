import { Component } from '@angular/core';
import {EditSupplierVM} from '../supplier-list/SupplierVM';
import {ActivatedRoute, Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {ToastrService} from 'ngx-toastr';
import {EditCustomerVM} from '../customer-list/CustomerVM';

@Component({
    selector: 'app-customer-edit',
    templateUrl: './customer-edit.component.html',
    styleUrl: './customer-edit.component.css',
    standalone: false
})
export class CustomerEditComponent {
  customer: EditCustomerVM = new EditCustomerVM();

  private apiUrl = 'http://localhost:7000/customer';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loadCustomerData(id);
  }

  loadCustomerData(id: number): void {
    this.http.get<EditCustomerVM>(`${this.apiUrl}/${id}`).subscribe({
      next: (data) => {
        console.log('Customer data loaded:', data);
        this.customer = data;
      },
      error: (err) => {
        console.error('Failed to load Customer data:', err);
        this.toastr.error('Failed to load Customer data.', 'Error'); // Error notification
        this.router.navigate(['/customer-list']);
      },
    });
  }


  saveChanges(): void {
    const id = this.route.snapshot.params['id'];
    this.http.put(`${this.apiUrl}/${id}`, this.customer).subscribe({
      next: () => {
        this.toastr.success('Changes saved successfully!', 'Success'); // Success notification
        setTimeout(() => this.router.navigate(['/customer-list']), 1500); // Redirect after 1.5 seconds
      },
      error: (err) => {
        console.error('Failed to save changes:', err);
        this.toastr.error('Failed to save changes.', 'Error'); // Error notification
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/customer-list']);
  }
}
