import {Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatDatepicker, MatDatepickerInput, MatDatepickerToggle} from '@angular/material/datepicker';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import {MatButton} from '@angular/material/button';
import {AudioService} from '../../../services/Audio-service/audio.service';
import {Task} from '../../../models/TaskDto';
import {MatIcon} from '@angular/material/icon';
import {UserResponse} from '../../../models/user.model';
import {MatNativeDateModule} from '@angular/material/core';
import {TaskStatusEnum} from '../../../Enums/TaskStatusEnum';
import {UserService} from '../../../endpoints/user-endpoints/user.service';

@Component({
  selector: 'app-task-description-dialog',
  standalone: true,
  templateUrl: './task-description-dialog.component.html',
  imports: [
    MatDialogContent,
    ReactiveFormsModule,
    MatOption,
    MatSelect,
    MatInput,
    MatDatepickerInput,
    MatDatepicker,
    MatDatepickerToggle,
    NgForOf,
    MatDialogActions,
    MatButton,
    MatDialogClose,
    MatDialogTitle,
    MatLabel,
    MatFormField,
    NgClass,
    NgIf,
    MatIcon,
    MatNativeDateModule
  ],
  styleUrl: './task-description-dialog.component.css'
})
export class TaskDescriptionDialogComponent implements OnInit {
  taskForm!: FormGroup;
  isEditMode = false;
  isCreateMode = false;
  users: UserResponse[] = [];

  statuses: string[] = Object.keys(TaskStatusEnum).filter(key => isNaN(Number(key)));

  constructor(
    private fb: FormBuilder,
    protected audioService: AudioService,
    private userService: UserService,
    private dialogRef: MatDialogRef<TaskDescriptionDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      Task?: Task,
      isEditMode: boolean
      isCreateMode: boolean
      darkMode: boolean,
    }
  ) {
  }

  ngOnInit(): void {
    this.taskForm = this.fb.group({
      taskName: [this.data?.Task?.taskName || '', Validators.required],
      assignedTo: [this.data?.Task?.assignedTo || null, Validators.required],
      partsNeeded: [this.data?.Task?.partsNeeded || ''],
      partsWasted: [this.data?.Task?.partsWasted || ''],
      startDate: [this.data?.Task?.startDate || null, Validators.required],
      endDate: [this.data?.Task?.endDate || null],
      status: [this.data?.Task?.status || '', Validators.required],
      priority: [this.data?.Task?.priority || ''],
      orderID: [this.data?.Task?.orderID || '', Validators.required],
    });

    this.loadUsers();

    this.isEditMode = this.data.isEditMode;
    this.isCreateMode = this.data.isCreateMode;
  }

  private populateFormFromTask(task: Task | undefined): void {
    if (!task) return;

    this.taskForm.patchValue({
      taskName: task.taskName || '',
      assignedTo: task.assignedTo || null,
      partsNeeded: task.partsNeeded || '',
      partsWasted: task.partsWasted || '',
      startDate: task.startDate || null,
      endDate: task.endDate || null,
      status: task.status || '',
      priority: task.priority || '',
      orderID: task.orderID || '',
    });
  }

  stringToEnum(value: string): TaskStatusEnum {
    return TaskStatusEnum[value as keyof typeof TaskStatusEnum];
  }

  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (data: UserResponse[]) => {
        this.users = data.filter(u => u.roleID == 2)
        if (this.data?.Task) {
          this.populateFormFromTask(this.data.Task);
        }
      }
    })
  }

  onSave(): void {
    if (this.taskForm.valid) {
      this.dialogRef.close(this.taskForm.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

}
