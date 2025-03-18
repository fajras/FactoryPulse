import {Component, HostListener} from '@angular/core';
import {User} from '../../../models/user.model';
import {AuthService} from '../../../services/auth-services/auth.service';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {ToastrService} from 'ngx-toastr';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {CooperatorService} from '../../../endpoints/cooperator-endpoints/cooperator.service';
import {Cooperator} from '../../../models/cooperator.model';
@Component({
    selector: 'app-cooperator-list',
    templateUrl: './cooperator-list.component.html',
    styleUrl: './cooperator-list.component.css',
    standalone: false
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


  constructor(
    private authService: AuthService,
    private router: Router,
    private http: HttpClient,
    private toastr: ToastrService,
    public themeService: ThemeService,
    private cooperatorService: CooperatorService,

  ) {}

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((mode:boolean) => {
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
    this.authService.logout();
    this.router.navigateByUrl('/landing-page');
  }

  goBack(): void {
    if (this.currentStep === 1) {
      this.router.navigate(['admin/dashboard']);
    }
  }

  loadCooperators(): void {
    this.cooperatorService.getCooperators().subscribe({
      next: (data) => {
        this.cooperators = data.sort((a, b) =>
          a.cooperatorName.localeCompare(b.cooperatorName)
        );
        this.filteredCooperator = [...this.cooperators];
        this.suggestedCooperator = [];
        this.selectedSuggestionIndex = -1;
      },
      error: (err) => {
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

    if (
      !target.closest('.search-container')
    ) {
      this.suggestedCooperator = [];
      this.selectedSuggestionIndex = -1;
    }
  }


  deleteCooperator(cooperatorId: number): void {
    this.cooperatorService.deleteCooperator(cooperatorId).subscribe({
      next: () => {
        this.cooperators = this.cooperators.filter(s => s.id !== cooperatorId);
        this.filteredCooperator = this.filteredCooperator.filter(s => s.id !== cooperatorId);
        this.toastr.success('cooperator deleted successfully.', 'Success');
      },
      error: (err) => {
        this.toastr.error('Failed to delete cooperator:', 'Error');
      }
    });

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
