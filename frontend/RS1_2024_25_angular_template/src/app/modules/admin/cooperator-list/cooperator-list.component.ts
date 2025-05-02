import { Component, HostListener } from '@angular/core';
import { User } from '../../../models/user.model';
import { AuthService } from '../../../services/auth-services/auth.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { ThemeService } from '../../../services/Theme-service/theme.service';
import { CooperatorService } from '../../../endpoints/cooperator-endpoints/cooperator.service';
import { Cooperator } from '../../../models/cooperator.model';
import { AudioService } from '../../../services/Audio-service/audio-service.service';
import { finalize, tap } from 'rxjs/operators';
import { DocumentDto } from '../../../models/documentDto';
import { MyPagedRequest } from '../../../helper/my-paged-request';
@Component({
  selector: 'app-cooperator-list',
  templateUrl: './cooperator-list.component.html',
  styleUrl: './cooperator-list.component.css',
  standalone: false,
})
export class CooperatorListComponent {
  user?: User;
  cooperators: Cooperator[] = [];
  filteredCooperator: Cooperator[] = [];
  suggestedCooperator: string[] = [];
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
    private http: HttpClient,
    private toastr: ToastrService,
    public themeService: ThemeService,
    private cooperatorService: CooperatorService,
    private audioService: AudioService
  ) {}

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
    });

    this.loadCooperators();
    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
  }
  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
  }

  onLogout(): void {
    this.audioService.playClickAudio();
    this.authService.logout();
    this.router.navigateByUrl('/landing-page');
  }

  goBack(): void {
    if (this.currentStep === 1) {
      this.router.navigate(['admin/dashboard']);
    }
  }

  loadCooperators(page: number = 1, pageSize: number = 10): void {
    const request: MyPagedRequest = { pageNumber: page, pageSize: pageSize };
    this.cooperatorService.getCooperators(request).subscribe({
      next: (data) => {
        this.cooperators = data.dataItems.sort((a, b) =>
          a.cooperatorName.localeCompare(b.cooperatorName)
        );

        this.totalItems = data.totalCount;
        this.totalPages = Math.ceil(this.totalItems / 10);
        this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);

        this.filteredCooperator = [...this.cooperators];
        this.suggestedCooperator = [];
        this.selectedSuggestionIndex = -1;
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        console.error('Failed to load suppliers:', err);
      },
    });
  }

  editCooperator(cooperatorId: number): void {
    console.log(cooperatorId);
    this.router.navigate(['admin/cooperator-edit', cooperatorId]);
  }

  filterCooperators(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredCooperator = this.cooperators.filter((cooperator) =>
      cooperator.cooperatorName.toLowerCase().includes(query)
    );

    this.suggestedCooperator = this.filteredCooperator
      .map((cooperator) => cooperator.cooperatorName)
      .slice(0, 5);
    this.selectedSuggestionIndex = -1;
  }

  applySuggestion(suggestion: string): void {
    this.searchQuery = suggestion;
    this.filterCooperators();
    this.suggestedCooperator = [];
    this.selectedSuggestionIndex = -1;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (!target.closest('.search-container')) {
      this.suggestedCooperator = [];
      this.selectedSuggestionIndex = -1;
    }
  }

  deleteCooperator(cooperatorId: number): void {
    this.cooperatorService.deleteCooperator(cooperatorId).subscribe({
      next: () => {
        this.cooperators = this.cooperators.filter(
          (s) => s.id !== cooperatorId
        );
        this.filteredCooperator = this.filteredCooperator.filter(
          (s) => s.id !== cooperatorId
        );
        this.toastr.success('cooperator deleted successfully.', 'Success');
      },
      error: (err) => {
        this.audioService.playErrorAudio();

        this.toastr.error('Failed to delete cooperator:', 'Error');
      },
    });
  }

  loadPage(event: Event) {
    console.log((event.target as HTMLSelectElement).value);
    this.pageNumber = parseInt((event.target as HTMLSelectElement).value, 10);
    this.loadCooperators();
  }

  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.suggestedCooperator.length > 0) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex + 1) % this.suggestedCooperator.length;
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        this.selectedSuggestionIndex =
          (this.selectedSuggestionIndex - 1 + this.suggestedCooperator.length) %
          this.suggestedCooperator.length;
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (this.selectedSuggestionIndex >= 0) {
          this.applySuggestion(
            this.suggestedCooperator[this.selectedSuggestionIndex]
          );
        }
      }
    }
  }
}
