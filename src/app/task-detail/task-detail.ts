import {
  Component,
  OnInit,
  inject,
  computed,
  HostListener
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  MessageService,
  ConfirmationService
} from 'primeng/api';
import { TaskService } from '../services/task';
import {
  TaskInterface,
  TaskStatus,
  TaskPriority
} from '../task.model';
import { DatePipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

import { ThemeService } from '../services/theme';
import { LanguageService } from '../services/language';
import { TranslatePipe } from '@ngx-translate/core';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { CanLeaveComponent } from '../guards/unsaved-changes-guard';

@Component({
  selector: 'app-task-detail',
  imports: [
    DatePipe,
    CardModule,
    ButtonModule,
    TagModule,
    ReactiveFormsModule,
    InputTextModule,
    TextareaModule,
    SelectModule,
    DatePickerModule,
    ConfirmDialogModule,
    TranslatePipe
  ],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetail implements OnInit, CanLeaveComponent {

  task: TaskInterface | undefined = undefined;

  // ============================================================
// EDIT STATE
// ============================================================

isEditing = false;

get isCompleted(): boolean {

  return this.task?.status === TaskStatus.Completed;

}

// ============================================================
// PRIORITY OPTIONS
// ============================================================

priorityOptions = [
  {
    label: 'PRIORITY.low',
    value: TaskPriority.Low
  },
  {
    label: 'PRIORITY.medium',
    value: TaskPriority.Medium
  },
  {
    label: 'PRIORITY.high',
    value: TaskPriority.High
  }
];

// ============================================================
// STATUS OPTIONS
// ============================================================

statusOptions = [
  {
    label: 'STATUS.pending',
    value: TaskStatus.Pending
  },
  {
    label: 'STATUS.in_progress',
    value: TaskStatus.InProgress
  },
  {
    label: 'STATUS.completed',
    value: TaskStatus.Completed
  }
];

// ============================================================
// EMAIL VALIDATION REGEX
// ============================================================

readonly emailPattern =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // ============================================================
// EDIT FORM
// ============================================================

editForm = new FormGroup({

  title: new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required
    ]
  }),

  description: new FormControl('', {
    nonNullable: true
  }),

  email: new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.pattern(this.emailPattern)
    ]
  }),

  priority: new FormControl(
    TaskPriority.Medium,
    {
      nonNullable: true
    }
  ),

  assignedTo: new FormControl('', {
    nonNullable: true
  }),

  taskFrom: new FormControl('', {
    nonNullable: true
  }),

  dueDate: new FormControl<Date | null>(
    null
  ),

  status: new FormControl(
    TaskStatus.Pending,
    {
      nonNullable: true
    }
  )

});

  // ============================================================
// THEME SERVICE
// ============================================================

private readonly themeService = inject(ThemeService);

readonly languageService = inject(LanguageService);
readonly language = this.languageService.language;

readonly languageLabel = computed(() =>
  this.language() === 'en' ? 'Français' : 'English'
);

toggleLanguage(): void {
  this.languageService.toggleLanguage();
}

readonly theme = this.themeService.theme;

readonly isDarkMode = this.themeService.isDarkMode;

readonly themeIcon = computed(() =>
  this.theme() === 'light'
    ? 'pi pi-moon'
    : 'pi pi-sun'
);

readonly themeLabel = computed(() =>
  this.theme() === 'light'
    ? 'THEME.DARK'
    : 'THEME.LIGHT'
);

  // ============================================================
  // DEPENDENCY INJECTION
  // ============================================================

constructor(
  private route: ActivatedRoute,
  private router: Router,
  private taskService: TaskService,
  private messageService: MessageService,
  private confirmationService: ConfirmationService
) {}

  // ============================================================
  // INITIALIZATION
  // ============================================================

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      const idParam = params.get('id');

      const parsedId =
        idParam !== null
          ? Number(idParam)
          : null;

      // Validate task ID.
      if (
        idParam === null ||
        !/^\d+$/.test(idParam) ||
        parsedId === null ||
        !Number.isSafeInteger(parsedId) ||
        parsedId <= 0
      ) {

        this.task = undefined;

        this.messageService.add({
          severity: 'warn',
          summary: this.languageService.translate('MESSAGES.INVALID_ID'),
          detail: this.languageService.translate('MESSAGES.INVALID_ID_DETAIL')
        });

        this.router.navigate(['/'], {
          replaceUrl: true
        });

        return;

      }


      // Reset editing state when switching tasks.
if (this.task?.id !== parsedId) {

  this.isEditing = false;

  this.editForm.reset();

}

// Load task from TaskService.
this.task =
  this.taskService.getTaskById(parsedId);

      // Check whether the task exists.
      if (!this.task) {

        this.messageService.add({
          severity: 'warn',
          summary: this.languageService.translate('MESSAGES.NOT_FOUND'),
          detail: this.languageService.translate('MESSAGES.NOT_FOUND_DETAIL', { id: parsedId })
        });

        this.router.navigate(['/'], {
          replaceUrl: true
        });

        return;

      }

    });

  }

 // ============================================================
// BACK TO TASK OVERVIEW
// ============================================================

goBack(): void {

  this.router.navigate(['/']);

}

// ============================================================
// TOGGLE THEME
// ============================================================

toggleTheme(): void {

  this.themeService.toggleTheme();

}

  // ============================================================
// STATUS SEVERITY
// ============================================================

getStatusSeverity(
  status: TaskStatus
): 'success' | 'info' | 'warn' | 'secondary' {

  switch (status) {

    case TaskStatus.Completed:
      return 'success';

    case TaskStatus.InProgress:
      return 'info';

    case TaskStatus.Pending:
      return 'warn';

    default:
      return 'secondary';

  }

}

// ============================================================
// PRIORITY SEVERITY
// ============================================================

getPrioritySeverity(
  priority: TaskPriority
): 'success' | 'warn' | 'danger' | 'secondary' {

  switch (priority) {

    case TaskPriority.Low:
      return 'success';

    case TaskPriority.Medium:
      return 'warn';

    case TaskPriority.High:
      return 'danger';

    default:
      return 'secondary';

  }

}

// ============================================================
// START EDIT
// ============================================================

startEdit(): void {

  if (!this.task) {
    return;
  }

  this.editForm.reset({

    title:
      this.task.name,

    description:
      this.task.description,

    email:
      this.task.email,

    priority:
      this.task.priority,

    assignedTo:
      this.task.assignedTo ?? '',

    taskFrom:
      this.task.taskFrom ?? '',

    dueDate:
      this.task.dueDate
        ? new Date(this.task.dueDate)
        : null,

    status:
      this.task.status

  });

  this.isEditing = true;

}

// ============================================================
// CANCEL EDIT
// ============================================================

cancelEdit(): void {

  this.isEditing = false;

  this.editForm.reset();

}

// ============================================================
// SAVE EDIT
// ============================================================

saveEdit(): void {

  if (!this.task || !this.isEditing) {
    return;
  }

  if (this.editForm.invalid) {

    this.editForm.markAllAsTouched();

    this.messageService.add({
      severity: 'warn',
      summary: this.languageService.translate('MESSAGES.INVALID_ENTRY'),
      detail:
        this.languageService.translate('MESSAGES.CHECK_FIELDS')
    });

    return;

  }

  const formValue =
    this.editForm.getRawValue();

  const newTitle =
    formValue.title.trim();

  if (!newTitle) {

    this.messageService.add({
      severity: 'warn',
      summary: this.languageService.translate('MESSAGES.INVALID_ENTRY'),
      detail:
        this.languageService.translate('MESSAGES.EMPTY_TITLE')
    });

    return;

  }

  const updatedTask: TaskInterface = {

    ...this.task,

    name:
      newTitle,

    description:
      formValue.description.trim(),

    email:
      formValue.email.trim(),

    priority:
      formValue.priority,

    dueDate:
      formValue.dueDate,

    status:
      formValue.status

  };

  if (formValue.assignedTo.trim()) {

    updatedTask.assignedTo =
      formValue.assignedTo.trim();

  } else {

    delete updatedTask.assignedTo;

  }

  if (formValue.taskFrom.trim()) {

    updatedTask.taskFrom =
      formValue.taskFrom.trim();

  } else {

    delete updatedTask.taskFrom;

  }

  this.taskService.updateTask(updatedTask);

  this.task =
    this.taskService.getTaskById(updatedTask.id);

  this.isEditing = false;

  this.editForm.reset();

  this.messageService.add({
    severity: 'success',
    summary: this.languageService.translate('MESSAGES.SAVED'),
    detail: this.languageService.translate('MESSAGES.UPDATED')
  });

}

// ============================================================
// COMPLETE / REOPEN TASK
// ============================================================

toggleTask(): void {

  if (!this.task || this.isEditing) {
    return;
  }

  const taskId = this.task.id;

  this.taskService.toggleTaskStatus(taskId);

  this.task =
    this.taskService.getTaskById(taskId);

  if (!this.task) {
    return;
  }

  const isCompleted =
    this.task.status === TaskStatus.Completed;

  this.messageService.add({

    severity:
      isCompleted
        ? 'success'
        : 'info',

    summary:
      isCompleted
        ? this.languageService.translate('MESSAGES.COMPLETED')
        : this.languageService.translate('MESSAGES.REOPENED'),

    detail:
      isCompleted
        ? this.languageService.translate('MESSAGES.COMPLETED_DETAIL')
        : this.languageService.translate('MESSAGES.REOPENED_DETAIL')

  });

}

// ============================================================
// DELETE TASK
// ============================================================

deleteTask(): void {

  if (!this.task || this.isEditing) {
    return;
  }

  const taskId = this.task.id;

  this.confirmationService.confirm({

    header: this.languageService.translate('DIALOG.DELETE_TASK'),

    message:
      this.languageService.translate('DIALOG.DELETE_TASK_MESSAGE'),

    icon:
      'pi pi-exclamation-triangle',

    acceptLabel: this.languageService.translate('DIALOG.YES'),

    rejectLabel: this.languageService.translate('DIALOG.NO'),

    acceptButtonStyleClass:
      'p-button-danger',

    accept: () => {

      this.taskService.deleteTask(taskId);

      this.task = undefined;

      this.messageService.add({
        severity: 'success',
        summary: this.languageService.translate('MESSAGES.DELETED'),
        detail: this.languageService.translate('MESSAGES.DELETED_DETAIL')
      });

      this.router.navigate(['/'], {
        replaceUrl: true
      });

    }

  });

}

// ============================================================
// UNSAVED CHANGES
// ============================================================

hasUnsavedChanges(): boolean {

  return this.isEditing && this.editForm.dirty;

}


// ============================================================
// UNSAVED CHANGES GUARD
// ============================================================

canDeactivate(): boolean | Promise<boolean> {

  if (!this.hasUnsavedChanges()) {
    return true;
  }

  return new Promise<boolean>(resolve => {

    this.confirmationService.confirm({

      key: 'unsavedChanges',

      header: this.languageService.translate('DIALOG.UNSAVED_CHANGES'),

      message:
        this.languageService.translate('DIALOG.UNSAVED_CHANGES_MESSAGE'),

      icon: 'pi pi-exclamation-triangle',

      acceptLabel: this.languageService.translate('DIALOG.LEAVE'),

      rejectLabel: this.languageService.translate('DIALOG.STAY'),

      acceptButtonStyleClass:
        'p-button-danger',

      rejectButtonStyleClass:
        'p-button-secondary p-button-outlined',

      accept: () => {

        resolve(true);

      },

      reject: () => {

        resolve(false);

      }

    });

  });

}

// ============================================================
// BROWSER UNLOAD PROTECTION
// ============================================================

@HostListener('window:beforeunload', ['$event'])
onBeforeUnload(event: BeforeUnloadEvent): void {

  if (this.hasUnsavedChanges()) {

    event.preventDefault();

    event.returnValue = true;

  }

}

}
