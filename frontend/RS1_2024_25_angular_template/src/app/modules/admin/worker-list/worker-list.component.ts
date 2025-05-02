import { Component, HostListener } from '@angular/core';
import { User } from '../../../models/user.model';
import { AuthService } from '../../../services/auth-services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import {
  Worker,
  WorkerService,
} from '../../../endpoints/worker-endpoint/worker-endpoint.service';
import { ThemeService } from '../../../services/Theme-service/theme.service';
import { MyPagedRequest } from '../../../helper/my-paged-request';
import { AudioService } from '../../../services/Audio-service/audio-service.service';

@Component({
  selector: 'app-worker-list',
  templateUrl: './worker-list.component.html',
  styleUrl: './worker-list.component.css',
  standalone: false,
})
export class WorkerListComponent {
  user?: User;
  workers: Worker[] = [];
  filteredWorkers: Worker[] = [];
  suggestedWorkers: string[] = [];
  searchQuery: string = '';
  currentStep = 1;
  isDarkMode: boolean = false;
  selectedSuggestionIndex: number = -1;

  pageNumber: number = 1;
  totalPages: number = 0;
  totalItems: number = 0;
  pages: number[] = [];

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService,
    public themeService: ThemeService,
    private workerService: WorkerService,
    private audioService: AudioService
  ) {}

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode) => {
      this.isDarkMode = mode;
    });
    this.loadWorkers();
    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
  }

  onLogout(): void {
    this.audioService.playClickAudio();
    this.authService.logout();
    this.router.navigateByUrl('/landing-page');
  }

  goBack(): void {
    if (this.currentStep === 1) {
      this.router.navigate(['/landing-page']);
    }
  }

  loadWorkers(page: number = 1, pageSize: number = 10): void {
    const request: MyPagedRequest = { pageNumber: page, pageSize: pageSize };
    this.workerService.getAllWorkers(request).subscribe({
      next: (data) => {
        this.workers = data.dataItems.sort((a, b) =>
          a.firstName.localeCompare(b.firstName)
        );
        this.filteredWorkers = [...this.workers];
        this.totalItems = data.totalCount;
        this.totalPages = Math.ceil(this.totalItems / pageSize);
        this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
        this.selectedSuggestionIndex = -1;
      },
      error: (err) => {
        this.audioService.playErrorAudio();
        console.error('Failed to load workers:', err);
      },
    });
  }
  loadPage(event: Event) {
    console.log((event.target as HTMLSelectElement).value);
    this.pageNumber = parseInt((event.target as HTMLSelectElement).value, 10);
    this.loadWorkers();
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
  }

  filterWorkers(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredWorkers = this.workers.filter((worker) =>
      worker.firstName.toLowerCase().includes(query)
    );

    this.suggestedWorkers = this.filteredWorkers
      .map((worker) => worker.firstName)
      .slice(0, 5);
    this.selectedSuggestionIndex = -1;
  }

  applySuggestion(suggestion: string): void {
    this.searchQuery = suggestion;
    this.filterWorkers();
    this.suggestedWorkers = [];
    this.selectedSuggestionIndex = -1;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (!target.closest('.search-container')) {
      this.suggestedWorkers = [];
      this.selectedSuggestionIndex = -1;
    }
  }

  deleteWorker(workerId: number): void {
    this.workerService.deleteWorker(workerId).subscribe({
      next: () => {
        this.workers = this.workers.filter(
          (worker) => worker.workerID !== workerId
        );
        this.filteredWorkers = this.filteredWorkers.filter(
          (worker) => worker.workerID !== workerId
        );

        this.toastr.success('Worker deleted successfully!', 'Success');
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to delete worker:', err);
        this.toastr.error('Failed to delete worker.', 'Error');
      },
    });
  }

  updateWorker(worker: Worker): void {
    if (
      !worker.firstName?.trim() ||
      !worker.lastName?.trim() ||
      !worker.email?.trim() ||
      !worker.phoneNumber?.trim() ||
      !worker.position?.trim()
    ) {
      this.audioService.playErrorAudio();
      this.toastr.error(
        'All fields must be filled out before updating!',
        'Validation Error'
      );

      worker.invalid = true;
      return;
    }

    this.workerService.updateWorker(worker.userID, worker).subscribe({
      next: () => {
        this.toastr.success('Worker updated successfully!', 'Success');
        worker.invalid = false;
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to update worker:', err);
        this.toastr.error('Failed to update worker.', 'Error');
      },
    });
  }

  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.suggestedWorkers.length > 0) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex + 1) % this.suggestedWorkers.length;
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex - 1 + this.suggestedWorkers.length) %
          this.suggestedWorkers.length;
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (this.selectedSuggestionIndex >= 0) {
          this.applySuggestion(
            this.suggestedWorkers[this.selectedSuggestionIndex]
          );
        }
      }
    }
  }
}
