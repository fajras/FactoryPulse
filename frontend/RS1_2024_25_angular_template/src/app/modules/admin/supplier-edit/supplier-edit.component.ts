import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { EditSupplierVM } from '../supplier-list/SupplierVM';
import {ToastrService} from 'ngx-toastr';

@Component({
    selector: 'app-supplier-edit',
    templateUrl: './supplier-edit.component.html',
    styleUrls: ['./supplier-edit.component.css'],
    standalone: false
})
export class SupplierEditComponent {
  supplier: EditSupplierVM = new EditSupplierVM();

  private apiUrl = 'http://localhost:7000/api/supplier';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loadSupplierData(id);
  }

  loadSupplierData(id: number): void {
    this.http.get<EditSupplierVM>(`${this.apiUrl}/${id}`).subscribe({
      next: (data) => {
        console.log('Supplier data loaded:', data);
        this.supplier = data;
      },
      error: (err) => {
        console.error('Failed to load supplier data:', err);
        this.toastr.error('Failed to load supplier data.', 'Error'); // Error notification
        this.router.navigate(['/supplier-list']);
      },
    });
  }


  saveChanges(): void {
    const id = this.route.snapshot.params['id'];
    this.http.put(`${this.apiUrl}/${id}`, this.supplier).subscribe({
      next: () => {
        this.toastr.success('Changes saved successfully!', 'Success'); // Success notification
        setTimeout(() => this.router.navigate(['/supplier-list']), 1500); // Redirect after 1.5 seconds
      },
      error: (err) => {
        console.error('Failed to save changes:', err);
        this.toastr.error('Failed to save changes.', 'Error'); // Error notification
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/supplier-list']);
  }
}
