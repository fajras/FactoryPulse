import { Component, HostListener } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth-services/auth.service';
import { User } from '../../../models/user.model';
import { ToastrService } from 'ngx-toastr';
import { ThemeService } from '../../../services/Theme-service/theme.service';
import {
  Facility,
  FacilityEndpointService,
  Machine,
  Location,
} from '../../../endpoints/facility-endpoint/facility-endpoint.service';
import { MyPagedRequest } from '../../../helper/my-paged-request';
import { AudioService } from '../../../services/Audio-service/audio-service.service';

@Component({
  selector: 'app-facility',
  templateUrl: './facility.component.html',
  styleUrls: ['./facility.component.css'],
  standalone: false,
})
export class FacilityListComponent {
  facilities: Facility[] = [];
  filterFacility: Facility[] = [];
  suggestedFacilities: string[] = [];
  locations: Location[] = [];
  selectedSuggestionIndex: number = -1;
  isDarkMode: boolean = false;
  private locationApi = 'http://localhost:7000/api/location';
  searchQuery: string = '';
  user?: User;
  currentStep = 1;
  showMachines?: boolean;

  pageNumber: number = 1;
  totalPages: number = 0;
  totalItems: number = 0;
  pages: number[] = [];

  constructor(
    private authService: AuthService,
    private router: Router,
    private http: HttpClient,
    private toastr: ToastrService,
    public themeService: ThemeService,
    private facilityService: FacilityEndpointService,
    private audioService: AudioService
  ) {}
  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
    });

    this.loadFacilities();
    this.loadLocations();
    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
  }
  loadLocations(): void {
    this.http.get<Location[]>(this.locationApi).subscribe({
      next: (data) => {
        this.locations = data;
      },
      error: (err) => {
        console.error('Failed to load locations:', err);
      },
    });
  }

  onLogout(): void {
    this.audioService.playClickAudio();
    this.authService.logout();
    this.router.navigateByUrl('/');
  }

  goBack(): void {
    if (this.currentStep === 1) {
      this.router.navigate(['admin/dashboard']);
    }
  }

  loadFacilities(page: number = 1, pageSize: number = 10): void {
    const request: MyPagedRequest = { pageNumber: page, pageSize: pageSize };
    this.facilityService.getFacilities(request).subscribe({
      next: (data) => {
        this.facilities = data.dataItems.sort((a, b) =>
          a.facilityName.localeCompare(b.facilityName)
        );
        this.filterFacility = [...this.facilities];
        this.totalItems = data.totalCount;
        this.totalPages = Math.ceil(this.totalItems / pageSize);
        this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
        this.selectedSuggestionIndex = -1;
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to load facilities:', err);
      },
    });
  }

  loadPage(event: Event) {
    console.log((event.target as HTMLSelectElement).value);
    this.pageNumber = parseInt((event.target as HTMLSelectElement).value, 10);
    this.loadFacilities();
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
  }
  getLocationDetails(locationID: number): string {
    const location = this.locations.find(
      (loc) => loc.locationID === locationID
    );
    return location ? `${location.country}, ${location.city}` : 'Unknown';
  }

  filterFacilities(): void {
    const query = this.searchQuery.toLowerCase();
    this.filterFacility = this.facilities.filter((facility) =>
      facility.facilityName.toLowerCase().includes(query)
    );

    this.suggestedFacilities = this.filterFacility
      .map((facility) => facility.facilityName)
      .slice(0, 5);
    this.selectedSuggestionIndex = -1;
  }

  applySuggestion(suggestion: string): void {
    this.searchQuery = suggestion;
    this.filterFacilities();
    this.suggestedFacilities = [];
    this.selectedSuggestionIndex = -1;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (!target.closest('.search-container')) {
      this.suggestedFacilities = [];
      this.selectedSuggestionIndex = -1;
    }
  }

  deleteFacility(facilityID: number): void {
    console.log(facilityID);
    this.facilityService.deleteFacility(facilityID).subscribe({
      next: () => {
        this.facilities = this.facilities.filter(
          (s) => s.facilityID !== facilityID
        );
        this.filterFacility = this.filterFacility.filter(
          (s) => s.facilityID !== facilityID
        );

        this.toastr.success('Facility deleted successfully.', 'Success');
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to delete facility:', err);
        this.toastr.error('Failed to delete facility.', 'Error');
      },
    });
  }

  updateFacility(facility: Facility): void {
    if (
      !facility.facilityName?.trim() ||
      facility.numberOfWorkers == null ||
      facility.numberOfOperations == null
    ) {
      facility.invalid = true;
      this.audioService.playErrorAudio();

      this.toastr.error(
        'All fields are required before updating!',
        'Validation Error'
      );
      return;
    }

    facility.invalid = false;
    this.facilityService
      .updateFacility(facility.facilityID, facility)
      .subscribe({
        next: () => {
          this.toastr.success('Facility updated successfully!', 'Success');
        },
        error: (err) => {
          this.audioService.playErrorAudio();

          console.error('Failed to update facility:', err);
          this.toastr.error('Failed to update facility.', 'Error');
        },
      });
  }

  toggleMachinesDropdown(index: number): void {
    const facility = this.facilities[index];
    console.log('Fetching machines for facility:', facility);
    if (!facility.showMachines) {
      // If machines are not loaded yet, fetch them
      this.facilityService
        .getMachinesByFacility(facility.facilityID)
        .subscribe({
          next: (data) => {
            facility.machines = data;
            facility.showMachines = true;
          },
          error: (err) => {
            this.audioService.playErrorAudio();

            console.error('Failed to load machines:', err);
          },
        });
    } else {
      facility.showMachines = !facility.showMachines;
    }
  }

  addNewFacility(): void {
    this.router.navigate(['admin/facility-add']);
  }

  newMachine = { machineName: '', machineType: '' };

  toggleAddMachineForm(facility: Facility): void {
    facility.showAddMachineForm = !facility.showAddMachineForm;
    this.newMachine = { machineName: '', machineType: '' }; // Reset form
  }

  addMachine(facility: Facility): void {
    const payload = {
      machineName: this.newMachine.machineName,
      machineType: this.newMachine.machineType,
      facilityID: facility.facilityID,
    };

    this.facilityService.addMachine(payload).subscribe({
      next: (response: Machine) => {
        this.toastr.success('Machine added successfully!', 'Success');

        if (!facility.machines) {
          facility.machines = [];
        }
        facility.machines.push(response);
        this.toggleAddMachineForm(facility);
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to add machine:', err);
        this.toastr.error('Failed to add machine.', 'Error');
      },
    });
  }

  deleteMachine(machineID: number | undefined, facility: Facility): void {
    if (!machineID) return;

    this.facilityService.deleteMachine(machineID).subscribe({
      next: () => {
        facility.machines = facility.machines?.filter(
          (machine) => machine.machineID !== machineID
        );
        this.toastr.success('Machine deleted successfully.', 'Success');
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to delete machine:', err);
        this.toastr.error('Failed to delete machine.', 'Error');
      },
    });
  }
  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.suggestedFacilities.length > 0) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex + 1) % this.suggestedFacilities.length;
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex - 1 + this.suggestedFacilities.length) %
          this.suggestedFacilities.length;
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (this.selectedSuggestionIndex >= 0) {
          this.applySuggestion(
            this.suggestedFacilities[this.selectedSuggestionIndex]
          );
        }
      }
    }
  }
}
