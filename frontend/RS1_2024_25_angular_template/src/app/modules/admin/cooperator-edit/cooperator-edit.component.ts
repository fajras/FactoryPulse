import { Component } from '@angular/core';
import {EditSupplierVM} from '../supplier-list/SupplierVM';
import {ActivatedRoute, Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {ToastrService} from 'ngx-toastr';
import {EditCooperatorVM} from '../cooperator-list/CooperatorsVM';

@Component({
    selector: 'app-cooperator-edit',
    templateUrl: './cooperator-edit.component.html',
    styleUrl: './cooperator-edit.component.css',
    standalone: false
})
export class CooperatorEditComponent {
  cooperator: EditCooperatorVM = new EditCooperatorVM();

  private apiUrl = 'http://localhost:7000/cooperator';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loadCooperatorData(id);
  }

  loadCooperatorData(id: number): void {
    this.http.get<EditCooperatorVM>(`${this.apiUrl}/${id}`).subscribe({
      next: (data) => {
        console.log('Cooperator data loaded:', data);
        this.cooperator = data;
      },
      error: (err) => {
        console.error('Failed to load cooperator data:', err);
        this.toastr.error('Failed to load cooperator data.', 'Error'); // Error notification
        this.router.navigate(['/cooperator-list']);
      },
    });
  }


  saveChanges(): void {
    const id = this.route.snapshot.params['id'];
    console.log(id);
    this.http.put(`${this.apiUrl}/${id}`, this.cooperator).subscribe({
      next: () => {
        this.toastr.success('Changes saved successfully!', 'Success'); // Success notification
        setTimeout(() => this.router.navigate(['/cooperator-list']), 1500); // Redirect after 1.5 seconds
      },
      error: (err) => {
        console.error('Failed to save changes:', err);
        this.toastr.error('Failed to save changes.', 'Error'); // Error notification
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/cooperator-list']);
  }
}
