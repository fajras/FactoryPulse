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
import {Task, TaskRequest} from '../../../models/TaskDto';
import {MatIcon} from '@angular/material/icon';
import {UserResponse} from '../../../models/user.model';
import {MatNativeDateModule} from '@angular/material/core';
import {TaskStatusEnum} from '../../../Enums/TaskStatusEnum';
import {UserService} from '../../../endpoints/user-endpoints/user.service';
import {ToastrService} from 'ngx-toastr';
import {TaskEndpointsService} from '../../../endpoints/task-endpoints/task-endpoints.service';
import {MatError} from '@angular/material/form-field';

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
        MatNativeDateModule,
        MatError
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
        private taskService: TaskEndpointsService,
        private fb: FormBuilder,
        protected audioService: AudioService,
        private userService: UserService,
        private toastr: ToastrService,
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
            partsNeeded: [this.data?.Task?.partsNeeded || '', Validators.required],
            partsWasted: [this.data?.Task?.partsWasted || '', Validators.required],
            startDate: [this.data?.Task?.startDate || null, Validators.required],
            endDate: [this.data?.Task?.endDate || null, Validators.required],
            status: [this.data?.Task?.status || '', Validators.required],
            priority: [this.data?.Task?.priority || '', Validators.required],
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
                this.users = data;
                if (this.data?.Task) {
                    this.populateFormFromTask(this.data.Task);
                }
            }
        })
    }

    onCreateTask() {
        if (this.taskForm.valid) {
            const newTask: TaskRequest = {
                taskName: this.taskForm.value.taskName,
                assignedTo: this.taskForm.value.assignedTo,
                partsNeeded: this.taskForm.value.partsNeeded,
                partsWasted: this.taskForm.value.partsWasted,
                startDate: this.taskForm.value.startDate,
                endDate: this.taskForm.value.endDate,
                status: this.taskForm.value.status,
                priority: this.taskForm.value.priority,
                orderID: this.taskForm.value.orderID
            }

            if (this.isCreateMode)
                this.taskService.createTask(newTask).subscribe({
                    next: () => {
                        this.toastr.success('Task updated !', "SUCCESS:");
                        this.audioService.playNotificationAudio();
                        this.dialogRef.close('Edit');
                    }
                });
            if (this.isEditMode)
                if (this.data.Task != null)
                    this.taskService.updateTask(this.data.Task?.taskID, newTask).subscribe({
                        next: () => {
                            this.dialogRef.close('Create');
                        }
                    })
        } else {
            this.taskForm.markAllAsTouched();
            this.toastr.error('Your task has fields are missing!', 'ERROR:');
            this.audioService.playErrorAudio();
        }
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
