import {Component, HostListener} from '@angular/core';
import {User} from '../../../models/user.model';
import {Supplier} from '../supplier-list/SupplierVM';
import {AuthService} from '../../../services/auth-services/auth.service';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {ToastrService} from 'ngx-toastr';
import {Worker} from './WorkerVM';
import {ThemeService} from '../../../services/Theme-service/theme.service';

@Component({
    selector: 'app-worker-list',
    templateUrl: './worker-list.component.html',
    styleUrl: './worker-list.component.css',
    standalone: false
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
  private apiUrl = 'http://localhost:7000/worker';

  constructor(
    private authService: AuthService,
    private router: Router,
    private http: HttpClient,
    private toastr: ToastrService,
    public themeService : ThemeService
  ) {}
  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode) => {
      this.isDarkMode = mode;
    });
    this.loadSWorkers();
    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/');
  }

  goBack(): void {
    if (this.currentStep === 1) {
      this.router.navigate(['/landing-page']);
    }
  }

  loadSWorkers(): void {
    this.http.get<Worker[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.workers = data.sort((a, b) =>
          a.firstName.localeCompare(b.firstName)
        );
        this.filteredWorkers = [...this.workers];
        this.selectedSuggestionIndex = -1;
      },
      error: (err) => {
        console.error('Failed to load suppliers:', err);
      },
    });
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

    if (
      !target.closest('.search-container')
    ) {
      this.suggestedWorkers = [];
      this.selectedSuggestionIndex = -1;
    }
  }


  deleteWorker(workerId: number): void {
    this.http.delete(`${this.apiUrl}/${workerId}`).subscribe({
      next: () => {
        this.workers = this.workers.filter(worker => worker.id !== workerId);
        this.filteredWorkers = this.filteredWorkers.filter(worker => worker.id !== workerId);

        this.toastr.success('Worker deleted successfully!', 'Success');
      },
      error: (err) => {
        console.error('Failed to delete worker:', err);
        this.toastr.error('Failed to delete worker.', 'Error');
      }
    });
  }


  updateWorker(worker: Worker): void {
    this.http.put(`${this.apiUrl}/${worker.id}`, worker).subscribe({
      next: () => {
        this.toastr.success('Worker updated successfully!', 'Success');
      },
      error: (err) => {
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
