import {Component, HostListener} from '@angular/core';
import {User} from '../../../models/user.model';
import {Supplier} from '../supplier-list/SupplierVM';
import {AuthService} from '../../../services/auth-services/auth.service';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {ToastrService} from 'ngx-toastr';
import {Worker} from './WorkerVM';

@Component({
  selector: 'app-worker-list',
  templateUrl: './worker-list.component.html',
  styleUrl: './worker-list.component.css'
})
export class WorkerListComponent {
  user?: User;
  workers: Worker[] = [];
  filteredWorkers: Worker[] = [];
  suggestedWorkers: string[] = [];
  searchQuery: string = '';
  currentStep = 1;
  isDarkMode: boolean = false;

  private apiUrl = 'http://localhost:7000/worker';

  constructor(
    private authService: AuthService,
    private router: Router,
    private http: HttpClient,
    private toastr: ToastrService
  ) {}
  ngOnInit(): void {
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
  }

  applySuggestion(suggestion: string): void {
    this.searchQuery = suggestion;
    this.filterWorkers();
    this.suggestedWorkers = [];
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (
      !target.closest('.search-container')
    ) {
      this.suggestedWorkers = [];
    }
  }


  deleteWorker(supplierId: number): void {
    this.http.delete(`${this.apiUrl}/${supplierId}`).subscribe({
      next: () => {
        this.workers = this.workers.filter(s => s.id !== supplierId);
        this.filteredWorkers = this.filteredWorkers.filter(s => s.id !== supplierId);
        this.toastr.success('Worker deleted successfully.', 'Success');
      },
      error: (err) => {
        this.toastr.error('Failed to delete worker:', 'Error');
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

}
