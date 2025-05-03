import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { SupplierService } from '../../../endpoints/supplier-endpoints/supplier.service';
import { AudioService } from '../../../services/Audio-service/audio-service.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-supplier-edit',
  templateUrl: './supplier-edit.component.html',
  styleUrls: ['./supplier-edit.component.css'],
  standalone: false,
})
export class SupplierEditComponent {
  supplier: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService,
    private supplierService: SupplierService,
    private audioService: AudioService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loadSupplierData(id);
  }

  loadSupplierData(id: number): void {
    this.supplierService.getSupplierById(id).subscribe({
      next: (data) => {
        console.log('Supplier data loaded:', data);
        this.supplier = data;
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to load supplier data:', err);
        this.toastr.error('Failed to load supplier data.', 'Error');
        this.router.navigate(['admin/supplier-list']);
      },
    });
  }

  saveChanges(): void {
    const id = this.route.snapshot.params['id'];
    this.supplierService.updateSupplier(id, this.supplier).subscribe({
      next: () => {
        this.toastr.success('Changes saved successfully!', 'Success');
        setTimeout(() => this.router.navigate(['admin/supplier-list']), 1500);
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to save changes:', err);
        this.toastr.error('Failed to save changes.', 'Error');
      },
    });
  }

  goBack(): void {
    this.router.navigate(['admin/dashboard']);
  }

  goBackOnce() {
    this.router.navigate(['admin/supplier-list']);
  }
}
