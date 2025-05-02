import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { CooperatorService } from '../../../endpoints/cooperator-endpoints/cooperator.service';
import { AudioService } from '../../../services/Audio-service/audio-service.service';

@Component({
  selector: 'app-cooperator-edit',
  templateUrl: './cooperator-edit.component.html',
  styleUrl: './cooperator-edit.component.css',
  standalone: false,
})
export class CooperatorEditComponent {
  cooperator: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService,
    private cooperatorService: CooperatorService,
    private audioService: AudioService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.loadCooperatorData(id);
  }

  loadCooperatorData(id: number): void {
    this.cooperatorService.getCooperatorById(id).subscribe({
      next: (data) => {
        console.log('Cooperator data loaded:', data);
        this.cooperator = data;
      },
      error: (err) => {
        this.audioService.playErrorAudio();
        console.error('Failed to load cooperator data:', err);
        this.toastr.error('Failed to load cooperator data.', 'Error');
        this.router.navigate(['admin/cooperator-list']);
      },
    });
  }

  saveChanges(): void {
    const id = this.route.snapshot.params['id'];
    console.log(id);
    this.cooperatorService.updateCooperator(id, this.cooperator).subscribe({
      next: () => {
        this.toastr.success('Changes saved successfully!', 'Success');
        setTimeout(() => this.router.navigate(['admin/cooperator-list']), 1500);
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
    this.router.navigate(['admin/cooperator-list']);
  }
}
