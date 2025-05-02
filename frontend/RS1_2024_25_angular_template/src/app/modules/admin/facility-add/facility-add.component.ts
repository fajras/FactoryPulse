import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FacilityEndpointService } from '../../../endpoints/facility-endpoint/facility-endpoint.service';
import { LocationService } from '../../../endpoints/location-endpoints/location.service';
import { AudioService } from '../../../services/Audio-service/audio-service.service';
@Component({
  selector: 'app-add-facility',
  templateUrl: './facility-add.component.html',
  styleUrls: ['./facility-add.component.css'],
  standalone: false,
})
export class FacilityAddComponent {
  facility = {
    facilityName: '',
    numberOfWorkers: 0,
    numberOfOperations: 0,
    locationID: 0,
  };

  location = {
    country: '',
    city: '',
    postalCode: '',
    stateOrProvince: '',
    address: '',
  };

  private locationApi = 'http://localhost:7000/api/location';

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService,
    private facilityService: FacilityEndpointService,
    private audioService: AudioService
  ) {}

  ngOnInit(): void {}

  addFacilityAndLocation(): void {
    this.http
      .post<{ locationID: number }>(this.locationApi, this.location)
      .subscribe({
        next: (response) => {
          this.toastr.success('Location added successfully!', 'Success');

          this.facility.locationID = response.locationID;

          this.facilityService.addFacility(this.facility).subscribe({
            next: () => {
              this.toastr.success('Facility added successfully!', 'Success');
              setTimeout(() => this.router.navigate(['admin/facility']), 1500);
            },
            error: (err) => {
              this.audioService.playErrorAudio();
              console.error('Failed to add facility:', err);
              this.toastr.error('Failed to add facility.', 'Error');
            },
          });
        },
        error: (err) => {
          this.audioService.playErrorAudio();
          console.error('Failed to add location:', err);
          this.toastr.error('Failed to add location.', 'Error');
        },
      });
  }

  goBack(): void {
    this.router.navigate(['admin/dashboard']);
  }
  goBackOnce(): void {
    this.router.navigate(['admin/facility']);
  }
}
