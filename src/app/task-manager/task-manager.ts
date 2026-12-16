import {
  Component,
  OnInit,
  computed,
  inject
} from '@angular/core';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  NgClass,
  DatePipe
} from '@angular/common';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CheckboxModule } from 'primeng/checkbox';
import { CardModule } from 'primeng/card';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';

import {
  MessageService,
  ConfirmationService
} from 'primeng/api';

import {
  TaskInterface,
  TaskPriority,
  TaskStatus
} from '../task.model';

import {
  TaskService
} from '../services/task';

import { ThemeService } from '../services/theme';

import { LanguageService } from '../services/language';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-task-manager',

  standalone: true,

  imports: [
    ReactiveFormsModule,
    NgClass,
    DatePipe,
    TableModule,
    SelectModule,
    DatePickerModule,
    TextareaModule,
    ButtonModule,
    InputTextModule,
    CheckboxModule,
    CardModule,
    ConfirmDialogModule,
    DialogModule,
    TranslatePipe
  ],

  templateUrl: './task-manager.html',

  styleUrls: ['./task-manager.css']
})
export class TaskManagerComponent implements OnInit {


  // ============================================================
  // THEME SIGNAL
  // ============================================================

  // ============================================================
// THEME SERVICE
// ============================================================

private readonly themeService = inject(ThemeService);

readonly theme = this.themeService.theme;

// ============================================================
// LANGUAGE SERVICE
// ============================================================

private readonly translateService = inject(TranslateService);

readonly languageService =
  inject(LanguageService);

readonly language =
  this.languageService.language;

readonly languageLabel = computed(() =>
  this.language() === 'en'
    ? 'Français'
    : 'English'
);

toggleLanguage(): void {

  this.languageService.toggleLanguage();

}

  // ============================================================
  // COMPUTED THEME VALUES
  //
  // ============================================================

  themeIcon = computed(() =>
    this.theme() === 'dark'
      ? 'pi pi-sun'
      : 'pi pi-moon'
        // ? : – the so-called ternary operator, a shorthand form of an if/else statement.
  );


  themeLabel = computed(() =>
    this.theme() === 'dark'
      ? 'THEME.LIGHT'
      : 'THEME.DARK'
        // ? : – the so-called ternary operator, a shorthand form of an if/else statement.
  );


  // ============================================================
  // TASK LIST
  // ============================================================

  tasks: TaskInterface[] = [];

  // ============================================================
  // BULK SELECTION
  // ============================================================

  taskSelectionControls =
    new Map<number, FormControl<boolean>>();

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
  // CREATE FORM
  // ============================================================

  createTaskDialogVisible = false;

  taskForm = new FormGroup({

    title: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required

      ]
    }),

    description: new FormControl('', {
      nonNullable: true
    }),

    // Required field with validation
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

    dueDate:
      new FormControl<Date | null>(
        null
      )

  });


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

    dueDate:
      new FormControl<Date | null>(
        null
      ),

    status: new FormControl(
      TaskStatus.Pending,
      {
        nonNullable: true
      }
    )

  });
  selectedTaskId: number | null = null;

  // ============================================================
  // EDIT STATE
  // ============================================================

  editingTaskId: number | null = null;
//

  // ============================================================
  // ENUMS FOR TEMPLATE
  // ============================================================

TaskPriority = TaskPriority;

// ============================================================
// TASK COMPLETION CHECK
// ============================================================

isTaskCompleted(task: TaskInterface): boolean {

  return task.status === TaskStatus.Completed;

}

  // ============================================================
  // DEPENDENCY INJECTION
  // ============================================================

  constructor(
  private messageService: MessageService,
  private confirmationService: ConfirmationService,
  private route: ActivatedRoute,
  private taskService: TaskService,
  private router: Router
  ) {}

  // ============================================================
  // TOGGLE THEME
  // ============================================================

  toggleTheme(): void {

  this.themeService.toggleTheme();

}

// ============================================================
// INITIALIZATION
// ============================================================

ngOnInit(): void {

  // Load tasks from the TaskService.
  this.refreshTasks();


  // Read the route parameter.
  this.route.paramMap.subscribe(params => {

    const idParam =
      params.get('id');


    // Convert the route parameter into a number.
    const parsedId =
      idParam !== null
        ? Number(idParam)
        : null;


    // Only accept positive, safe integer IDs
    // consisting exclusively of digits.
    this.selectedTaskId =

      idParam !== null &&
      /^\d+$/.test(idParam) &&
      parsedId !== null &&
      Number.isSafeInteger(parsedId) &&
      parsedId > 0

        ? parsedId
        : null;



    // ========================================================
    // INVALID TASK ID
    // ========================================================

    if (
      idParam !== null &&
      this.selectedTaskId === null
    ) {

      this.messageService.add({

        severity: 'warn',

        summary: this.translateService.instant('MESSAGES.INVALID_ID'),

        detail:
          this.translateService.instant('MESSAGES.INVALID_ID_DETAIL')

      });


      // Redirect to the task overview.
      this.router.navigate(['/'], {
        replaceUrl: true
      });


      return;

    }


    // ========================================================
    // TASK EXISTENCE CHECK
    // ========================================================

    if (this.selectedTaskId !== null) {

      const taskExists =
        this.tasks.some(
          task => task.id === this.selectedTaskId
        );


      if (!taskExists) {

        this.messageService.add({

          severity: 'warn',

          summary: this.translateService.instant('MESSAGES.NOT_FOUND'),

          detail:
            this.translateService.instant('MESSAGES.NOT_FOUND_DETAIL', { id: this.selectedTaskId })

        });


        this.selectedTaskId = null;


        // Redirect to the task overview.
        this.router.navigate(['/'], {
          replaceUrl: true
        });


        return;

      }

    }

  });

}

// ============================================================
// OPEN TASK / TOGGLE TASK SELECTION
// ============================================================

openTask(id: number): void {

  // Prevent navigation while a task is being edited.
  if (this.editingTaskId !== null) {

    return;

  }


  // Clear the selection if the task is already selected.
  if (this.selectedTaskId === id) {

    this.router.navigate(['/']);

    return;

  }


  // Navigate to the selected task.
  this.router.navigate(['/', id]);

}

// ============================================================
// OPEN TASK DETAILS
// ============================================================

openTaskDetails(id: number): void {

  if (this.editingTaskId !== null) {
    return;
  }

  this.router.navigate(['/tasks', id]);

}

// ============================================================
// REFRESH TASKS
// ============================================================
  private refreshTasks(): void {

    this.tasks =
      this.taskService.getTasks();

  }

  // ============================================================
  // SELECTION CONTROL
  // ============================================================

  getSelectionControl(
    id: number
  ): FormControl<boolean> {
    let control =
      this.taskSelectionControls.get(id);

      if (!control) {

        control =
        new FormControl(false, {
          nonNullable: true

        });

        this.taskSelectionControls.set(
        id,
        control
      );

    }

        return control;

  }


  // ============================================================
  // CREATE TASK DIALOG
  // ============================================================

  openCreateTaskDialog(): void {
    this.resetTaskForm();
    this.createTaskDialogVisible = true;
  }

  closeCreateTaskDialog(): void {
    this.createTaskDialogVisible = false;
    this.resetTaskForm();
  }

  onCreateTaskDialogVisibilityChange(visible: boolean): void {
    if (visible) {
      this.createTaskDialogVisible = true;
    } else {
      this.closeCreateTaskDialog();
    }
  }

  // ============================================================
  // ADD TASK
  // ============================================================

  addTask(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();


      this.messageService.add({
        severity: 'warn',
        summary: this.translateService.instant('MESSAGES.INVALID_ENTRY'),
        detail:
          this.translateService.instant('MESSAGES.CHECK_FIELDS')
      });

      return;

    }

    const formValue =
      this.taskForm.getRawValue();

    const taskTitle =
      formValue.title.trim();

    if (!taskTitle) {

      this.messageService.add({
        severity: 'warn',
        summary: this.translateService.instant('MESSAGES.INVALID_ENTRY'),
        detail:
          this.translateService.instant('MESSAGES.EMPTY_TITLE')
      });


      return;

    }

    const newTask: TaskInterface = {
      id:
        Date.now(),

        name:
        taskTitle,

        description:
        formValue.description.trim(),

        email:
        formValue.email.trim(),

      creationDate:
        new Date(),

        dueDate:
        formValue.dueDate,

        status:
        TaskStatus.Pending,

        priority:
        formValue.priority,

        ...(formValue.assignedTo.trim() && {
      assignedTo:
      formValue.assignedTo.trim()
      }),

      ...(formValue.taskFrom.trim() && {
      taskFrom:
      formValue.taskFrom.trim()
      }),

    };

    this.taskService.addTask(
      newTask
    );

    this.refreshTasks();

    this.taskSelectionControls.set(

      newTask.id,

      new FormControl(false, {
        nonNullable: true
      })

    );


    this.messageService.add({
      severity: 'success',
      summary: this.translateService.instant('MESSAGES.SUCCESS'),
      detail: this.translateService.instant('MESSAGES.ADDED')
    });

    this.closeCreateTaskDialog();

  }


  // ============================================================
  // RESET CREATE FORM
  // ============================================================

  resetTaskForm(): void {

    this.taskForm.reset({

      title: '',

      description: '',

      email: '',

      priority:
        TaskPriority.Medium,

      assignedTo:
      '',

      taskFrom:
      '',

      dueDate:
        null

    });

  }

  // ============================================================
  // START EDIT
  // ============================================================

  startEdit(id: number): void {

    const task =
      this.tasks.find(
        task => task.id === id
      );


    if (!task) {
      return;
    }

    this.editingTaskId =
      id;

    this.editForm.setValue({

      title:
        task.name,

      description:
        task.description,

      email:
        task.email,

      priority:
        task.priority,

      assignedTo:
      task.assignedTo ?? '',

      taskFrom:
      task.taskFrom ?? '',

      dueDate:
        task.dueDate,

      status:
        task.status

    });

  }


  // ============================================================
  // SAVE EDIT
  // ============================================================

  saveEdit(id: number): void {

    if (this.editForm.invalid) {

      this.editForm.markAllAsTouched();


      this.messageService.add({
        severity: 'warn',
        summary: this.translateService.instant('MESSAGES.INVALID_ENTRY'),
        detail:
          this.translateService.instant('MESSAGES.CHECK_FIELDS')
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
        summary: this.translateService.instant('MESSAGES.INVALID_ENTRY'),
        detail:
          this.translateService.instant('MESSAGES.EMPTY_TITLE')
      });


      return;

    }

    const existingTask =
      this.tasks.find(
        task => task.id === id
      );


    if (!existingTask) {
      return;
    }

    const updatedTask: TaskInterface = {

      ...existingTask,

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

    this.taskService.updateTask(
      updatedTask
    );

    this.refreshTasks();

    this.editingTaskId =
      null;

    this.resetEditForm();


    this.messageService.add({
      severity: 'success',
      summary: this.translateService.instant('MESSAGES.SAVED'),
      detail: this.translateService.instant('MESSAGES.UPDATED')
    });

  }


  // ============================================================
  // CANCEL EDIT
  // ============================================================

  cancelEdit(): void {

    this.editingTaskId =
      null;

    this.resetEditForm();

  }

  // ============================================================
  // RESET EDIT FORM
  // ============================================================

  resetEditForm(): void {

    this.editForm.reset({

      title: '',

      description: '',

      email: '',

      priority:
        TaskPriority.Medium,

      assignedTo:
      '',

      taskFrom:
      '',

      dueDate:
        null,

      status:
        TaskStatus.Pending

    });

  }


  // ============================================================
  // COMPLETE / REOPEN
  // ============================================================

  toggleTask(id: number): void {


    const task =
      this.tasks.find(

        task => task.id === id

      );


    if (!task) {
      return;
    }

    const newStatus =

      task.status === TaskStatus.Completed

        ? TaskStatus.Pending
        : TaskStatus.Completed;
         // ? : – the so-called ternary operator, a shorthand form of an if/else statement.

    this.taskService.toggleTaskStatus(
      id
    );

    // Save status and update task list
    this.refreshTasks();

    this.messageService.add({

      severity:
        newStatus === TaskStatus.Completed
          ? 'success'
          : 'info',
            // ? : – the so-called ternary operator, a shorthand form of an if/else statement.

      summary:
        newStatus === TaskStatus.Completed
          ? this.translateService.instant('MESSAGES.COMPLETED')
          : this.translateService.instant('MESSAGES.REOPENED'),
            // ? : – the so-called ternary operator, a shorthand form of an if/else statement.
      detail:
        newStatus === TaskStatus.Completed
          ? this.translateService.instant('MESSAGES.COMPLETED_DETAIL')
          : this.translateService.instant('MESSAGES.REOPENED_DETAIL')
           // ? : – the so-called ternary operator, a shorthand form of an if/else statement.
    });

  }


  // ============================================================
  // DELETE / BULK DELETE
  // ============================================================

    deleteTask(id: number): void {

    const selectedTasks =
      this.tasks.filter(task =>

        this
          .getSelectionControl(task.id)

          .value

      );

    // ==========================================================
    // BULK DELETE
    // ==========================================================

    if (selectedTasks.length > 0) {

      this.confirmationService.confirm({

        header:
          this.translateService.instant('DIALOG.BULK_DELETE'),

        message:
          this.translateService.instant('DIALOG.BULK_DELETE_MESSAGE', { count: selectedTasks.length }),

          icon:
          'pi pi-exclamation-triangle',
        acceptLabel:
          this.translateService.instant('DIALOG.YES'),

          rejectLabel:
          this.translateService.instant('DIALOG.NO'),

          acceptButtonStyleClass:
          'p-button-danger',

          accept: () => {

          const selectedIds =

          selectedTasks.map(
              task => task.id

            );

          this.taskService.deleteTasks(
            selectedIds
          );

          this.refreshTasks();


          selectedIds.forEach(id => {

            this.taskSelectionControls.delete(id);

          });


// Clear route selection if the selected task was deleted.
if (
  this.selectedTaskId !== null &&
  selectedIds.includes(this.selectedTaskId)
) {

  this.selectedTaskId = null;

  this.router.navigate(['/'], {
    replaceUrl: true
  });

}

          if (
            this.editingTaskId !== null &&

            selectedIds.includes(

              this.editingTaskId
            )
          ) {

            this.editingTaskId =
              null;


            this.resetEditForm();


          }


          this.messageService.add({
            severity: 'success',
            summary: this.translateService.instant('MESSAGES.DELETED'),
            detail:
              this.translateService.instant('MESSAGES.BULK_DELETED', { count: selectedTasks.length })

          });

        }

      });


      return;


    }


    this.taskService.deleteTask(
      id
    );


    this.refreshTasks();


    this.taskSelectionControls.delete(
      id
    );

    // Clear route selection if the selected task was deleted.
if (this.selectedTaskId === id) {

  this.selectedTaskId = null;

  this.router.navigate(['/'], {
    replaceUrl: true
  });

}

    if (this.editingTaskId === id) {

      this.editingTaskId =
        null;

      this.resetEditForm();

    }

    this.messageService.add({
      severity: 'info',
      summary: this.translateService.instant('MESSAGES.DELETED'),
      detail: this.translateService.instant('MESSAGES.DELETED_DETAIL')

    });

  }

}
