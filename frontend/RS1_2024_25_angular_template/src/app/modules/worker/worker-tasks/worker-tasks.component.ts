import {Component, HostListener, inject, OnInit} from '@angular/core';
import {User} from '../../../models/user.model';
import {Task} from '../../../models/TaskDto';
import {TaskFilterEnum} from '../../../Enums/TaskFilterEnum';
import {TaskStatusEnum} from '../../../Enums/TaskStatusEnum';
import {AuthService} from '../../../services/auth-services/auth.service';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';
import {ThemeService} from '../../../services/Theme-service/theme.service';
import {AudioService} from '../../../services/Audio-service/audio.service';
import {OrderEndpointsService} from '../../../endpoints/order-endpoints/order-endpoints.service';
import {TaskEndpointsService} from '../../../endpoints/task-endpoints/task-endpoints.service';
import {UserService} from '../../../endpoints/user-endpoints/user.service';
import {TaskDescriptionDialogComponent} from '../../shared/task-description-dialog/task-description-dialog.component';
import {DeleteDialogComponent} from '../../shared/delete-dialog/delete-dialog.component';
import {MatDialog} from '@angular/material/dialog';
import {LanguageService} from '../../../services/language.service';

@Component({
  selector: 'app-worker-tasks',
  templateUrl: './worker-tasks.component.html',
  styleUrl: './worker-tasks.component.css',
  standalone: false
})
export class WorkerTasksComponent implements OnInit {
  user?: User;
  isDarkMode: boolean = false;
  currentStep = 1;
  searchQuery: string = '';

  //TABLE VARS / FILTERS -->
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  suggestedTasks: string[] = [];
  selectedSuggestionIndex: number = -1;
  taskFilterOption: TaskFilterEnum = TaskFilterEnum["No Filter"];
  filters = Object.keys(TaskFilterEnum).filter(key => isNaN(Number(key)));
  isEditActive: boolean = false;
  currentPage: number = 1;
  pages: number = 0;
  selectedTaskStatus: TaskStatusEnum = TaskStatusEnum["No Status"];
  taskStatusArray: string[] = Object.keys(TaskStatusEnum).filter(key => isNaN(Number(key)));

  //<--

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService,
    public themeService: ThemeService,
    public audioService: AudioService,
    protected orderEndpointService: OrderEndpointsService,
    protected taskEndpointService: TaskEndpointsService,
    protected userService: UserService,
    public languageService: LanguageService) {

  }

  ngOnInit() {
    this.themeService.darkMode$.subscribe((mode: boolean) => {
      this.isDarkMode = mode;
      this.taskFilterOption = this.filters[0] as unknown as TaskFilterEnum;
      this.loadTasks();
    });

    this.authService.user().subscribe({
      next: (response) => {
        this.user = response;
      },
    });
    this.user = this.authService.getuser();
  }

  loadTasks(_pageNumber: number = 1, _pageSize: number = 5, _filterOption: TaskFilterEnum = TaskFilterEnum["No Filter"]): void {
    let filterText = this.searchQuery;
    if (this.searchQuery == '')
      filterText = "empty";

    this.taskEndpointService.getTasks({
      Filter: this.mapTaskFilter(),
      FilterText: filterText,
      Status: this.mapTaskStatus(),
      pageNumber: _pageNumber,
      pageSize: _pageSize
    }).subscribe({
      next: (response) => {
        if (response.dataItems.length == 0) {
          if (this.currentPage > 1)
            this.currentPage = this.currentPage - 1;
          this.loadTasks();
        }
        this.tasks = response.dataItems;
        this.filteredTasks = response.dataItems;
        this.pages = response.totalPages;
      },
      error: (err) => {
        this.toastr.error(err.message, "ERROR:");
        this.audioService.playErrorAudio();
      }
    });
  }

  goBack(): void {
    if (this.currentStep === 1) {
      this.audioService.playClickAudio();
      this.router.navigate(['/landing-page']);
    }
  }

  onLogout(): void {
    this.audioService.playClickAudio();
    this.authService.logout();
    this.router.navigateByUrl('/');
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (
      !target.closest('.search-container')
    ) {
      this.suggestedTasks = [];
      this.selectedSuggestionIndex = -1;
    }
  }

  mapTaskFilter(): string {
    switch (this.taskFilterOption.toString()) {
      case 'Assigned To Name':
        return "AssignedToName";
      case 'Task Name':
        return "TaskName";
      case 'Status':
        return 'Status';
      case 'No Filter':
        return "NoFilter";
      default:
        return "NoFilter";
    }
  }

  mapTaskStatus(): string {
    switch (this.selectedTaskStatus.toString()) {
      case 'New':
        return "New";
      case 'Stopped':
        return "Stopped";
      case 'No Status':
        return "NoStatus";
      case 'Completed':
        return "Completed";
      case 'In Progress':
        return "InProgress";
      default:
        return "NoStatus";
    }
  }

  stringToEnum(input: string) {
    return TaskStatusEnum[input as keyof typeof TaskStatusEnum];
  }

  loadUserDetails(UserID: number, task: Task): void {
    this.userService.getUser(UserID).subscribe({
      next: (response) => {
        task.assignedToName = response.userName;
      },
      error: (err) => {
        task.assignedToName = " ";
      }
    });
  }

  openDialogDescription(task?: Task, isEditMode: boolean = false, isCreateMode: boolean = false): void {
    const dialogRef = this.dialogDescription.open(TaskDescriptionDialogComponent, {
      width: '800px',       // or '90%' for responsive design
      maxHeight: '90vh',
      data: {
        Task: task,
        isEditMode: isEditMode,
        isCreateMode: isCreateMode,
        isWorker: true,
        darkMode: this.isDarkMode,
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result == 'Create') {
        this.toastr.success('Task created !', "SUCCESS:");
        this.audioService.playNotificationAudio();
      }
      if (result == 'Edit') {
        this.toastr.success('Task updated !', "SUCCESS:");
        this.audioService.playNotificationAudio();
      }
      this.loadTasks(this.currentPage);
    });
  }

  openDialogDelete(TaskName: string, TaskID: number, taskDescription: string): void {
    const dialogRef = this.dialogDelete.open(DeleteDialogComponent, {
      width: '600px',
      data: {Title: TaskName, Description: taskDescription, darkMode: this.isDarkMode},
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.taskEndpointService.deleteTask(TaskID).subscribe({
          next: (resault: boolean) => {
            this.toastr.success(`Task (${TaskName}) deleted!`, 'SUCCESS');
            this.audioService.playNotificationAudio();
            this.loadTasks(this.currentPage);
          },
          error: (err) => {
            this.toastr.error(err.message, "ERROR:");
            this.audioService.playErrorAudio();
          }
        });
      }
    });
  }

  changeLanguage(lang: string) {
    this.languageService.changeLanguage(lang);
  }

  readonly dialogDescription: MatDialog = inject(MatDialog);
  readonly dialogDelete: MatDialog = inject(MatDialog);
}
