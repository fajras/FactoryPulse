import { Component } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {ToastrService} from 'ngx-toastr';
import {CustomerService} from '../../../endpoints/customer-endpoints/customer.service';
import {AudioService} from '../../../services/Audio-service/audio-service.service';

@Component({
    selector: 'app-customer-edit',
    templateUrl: './customer-edit.component.html',
    styleUrl: './customer-edit.component.css',
    standalone: false
})
export class CustomerEditComponent {
  customer: any ;


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private toastr: ToastrService,
    private customerService: CustomerService,
    private audioService: AudioService


  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loadCustomerData(id);
  }

  loadCustomerData(id: number): void {
    this.customerService.getCustomerById(id).subscribe({
      next: (data) => {
        console.log('Customer data loaded:', data);
        this.customer = data;
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to load Customer data:', err);
        this.toastr.error('Failed to load Customer data.', 'Error'); // Error notification
        this.router.navigate(['admin/customer-list']);
      },
    });
  }


  saveChanges(): void {
    const id = this.route.snapshot.params['id'];
    this.customerService.updateCustomer(id, this.customer).subscribe({
      next: () => {
        this.toastr.success('Changes saved successfully!', 'Success'); // Success notification
        setTimeout(() => this.router.navigate(['admin/customer-list']), 1500); // Redirect after 1.5 seconds
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to save changes:', err);
        this.toastr.error('Failed to save changes.', 'Error'); // Error notification
      },
    });
  }

  goBack(): void {
    this.router.navigate(['admin/dashboard']);
  }

  goBackOnce() {
    this.router.navigate(['admin/customer-list']);

  }
}
