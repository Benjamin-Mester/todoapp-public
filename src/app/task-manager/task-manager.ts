import {
  Component,
  OnInit,
  DestroyRef,
  NgZone,
  computed,
  signal,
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
import { sortTasks, type TaskSort, type TaskSortField } from './task-sort';

import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { TaskTransfer } from '../task-transfer/task-transfer';
import { TaskDashboard } from '../task-dashboard/task-dashboard';
import type { DashboardFilter } from '../task-dashboard/task-dashboard-stats';

import { LanguageSelector } from '../language-selector/language-selector';
import { filterTasks, personOptions, type DueFilter, type PersonField } from './task-filter';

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
    TranslatePipe,
    LanguageSelector,
    TaskDashboard,
    TaskTransfer
  ],

  templateUrl: './task-manager.html',

  styleUrls: ['./task-manager.css', './task-filter-toolbar.css']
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

  private readonly tasksState = signal<TaskInterface[]>([]);
  private readonly dashboardDateState = signal(new Date());
  readonly dashboardDate = this.dashboardDateState.asReadonly();
  private readonly dashboardDestroyRef = inject(DestroyRef);
  private readonly dashboardZone = inject(NgZone);

  private refreshDashboardDate(): void {
    // Defer date-based visibility changes while an inline editor is open.
    if (this.editingTaskId !== null) return;

    const now = new Date();
    const previous = this.dashboardDate();
    if (now.toDateString() === previous.toDateString()) return;

    this.dashboardZone.run(() => {
      this.dashboardDateState.set(now);
      this.clearHiddenSelections();
    });
  }

  // The full list remains the source for task management.
  get tasks(): TaskInterface[] {
    return this.tasksState();
  }

  set tasks(value: TaskInterface[]) {
    this.tasksState.set([...value]);
    this.clearHiddenSelections();
  }

  private readonly searchState = signal('');
  readonly searchQuery = this.searchState.asReadonly();

  readonly hasSearch = computed(() => this.searchQuery().trim().length > 0);

  private readonly statusFilterState = signal<TaskStatus | null>(null);
  private readonly priorityFilterState = signal<TaskPriority | null>(null);

  readonly statusFilter = this.statusFilterState.asReadonly();
  readonly priorityFilter = this.priorityFilterState.asReadonly();

  private readonly assignedFilterState = signal<string | null>(null);
  private readonly requesterFilterState = signal<string | null>(null);
  private readonly dueFilterState = signal<DueFilter | null>(null);

  readonly assignedFilter = this.assignedFilterState.asReadonly();
  readonly requesterFilter = this.requesterFilterState.asReadonly();
  readonly dueFilter = this.dueFilterState.asReadonly();

  readonly assignedOptions = computed(() =>
    personOptions(this.tasksState(), 'assignedTo', this.assignedFilter())
  );
  readonly requesterOptions = computed(() =>
    personOptions(this.tasksState(), 'taskFrom', this.requesterFilter())
  );

  readonly dueOptions: { label: string; value: DueFilter }[] = [
    { label: 'FILTER.OVERDUE', value: 'overdue' },
    { label: 'FILTER.TODAY', value: 'today' },
    { label: 'FILTER.NEXT_7_DAYS', value: 'next7' },
    { label: 'FILTER.NO_DUE_DATE', value: 'none' }
  ];

  personFilterValue(value: string | null): string {
    return value === null ? '' : 'person:' + value;
  }

  setPersonFilter(field: PersonField, value: string): void {
    if (this.editingTaskId !== null) return;

    const options = field === 'assignedTo' ? this.assignedOptions() : this.requesterOptions();
    const person = value.startsWith('person:') ? value.slice(7) : null;
    const selected = person === '' || (person !== null && options.includes(person)) ? person : null;
    const state = field === 'assignedTo' ? this.assignedFilterState : this.requesterFilterState;
    state.set(selected);
    this.clearHiddenSelections();
  }

  setDueFilter(value: string): void {
    if (this.editingTaskId !== null) return;

    this.dueFilterState.set(this.dueOptions.find(option => option.value === value)?.value ?? null);
    this.clearHiddenSelections();
  }

  readonly hasActiveFilters = computed(() =>
    this.hasSearch() || this.statusFilter() !== null || this.priorityFilter() !== null ||
    this.assignedFilter() !== null || this.requesterFilter() !== null || this.dueFilter() !== null
  );

  private readonly languageService = inject(LanguageService);
  readonly dashboardLocale = this.languageService.language;

  readonly dashboardFilter = computed<DashboardFilter | null>(() => {
    if (this.hasSearch() || this.priorityFilter() !== null ||
        this.assignedFilter() !== null || this.requesterFilter() !== null) {
      return null;
    }

    const status = this.statusFilter();
    const due = this.dueFilter();
    if (status === null && due === null) return 'all';
    if (status === null && (due === 'overdue' || due === 'today')) return due;
    if (due !== null) return null;
    if (status === TaskStatus.Pending) return 'pending';
    if (status === TaskStatus.InProgress) return 'in-progress';
    if (status === TaskStatus.Completed) return 'completed';
    return null;
  });

  // Dashboard shortcuts replace the existing filters, while preserving sorting.
  applyDashboardFilter(filter: DashboardFilter): void {
    if (this.editingTaskId !== null) return;

    this.clearFilterStates();

    switch (filter) {
      case 'pending':
        this.statusFilterState.set(TaskStatus.Pending);
        break;
      case 'in-progress':
        this.statusFilterState.set(TaskStatus.InProgress);
        break;
      case 'completed':
        this.statusFilterState.set(TaskStatus.Completed);
        break;
      case 'overdue':
      case 'today':
        this.dueFilterState.set(filter);
        break;
    }

    this.clearHiddenSelections();
  }

  private readonly sortState = signal<TaskSort | null>(null);
  readonly sort = this.sortState.asReadonly();

  toggleSort(field: TaskSortField): void {
    if (this.editingTaskId !== null) return;

    const current = this.sort();
    if (current?.field !== field) {
      this.sortState.set({ field, direction: 'asc' });
    } else if (current.direction === 'asc') {
      this.sortState.set({ field, direction: 'desc' });
    } else {
      this.sortState.set(null);
    }
  }

  sortIcon(field: TaskSortField): string {
    const current = this.sort();
    if (current?.field !== field) return 'pi pi-sort-alt';
    return current.direction === 'asc' ? 'pi pi-sort-amount-up-alt' : 'pi pi-sort-amount-down';
  }

  sortAria(field: TaskSortField): 'ascending' | 'descending' | null {
    const current = this.sort();
    if (current?.field !== field) return null;
    return current.direction === 'asc' ? 'ascending' : 'descending';
  }

  readonly visibleTasks = computed(() =>
    sortTasks(filterTasks(
      this.tasksState(),
      this.searchQuery(),
      this.statusFilter(),
      this.priorityFilter(),
      {
        assignedTo: this.assignedFilter(),
        taskFrom: this.requesterFilter(),
        due: this.dueFilter(),
        today: this.dashboardDate()
      }
    ), this.sort(), this.languageService.language())
  );

  setStatusFilter(value: string): void {
    if (this.editingTaskId !== null) {
      return;
    }

    const option = this.statusOptions.find(option => option.value === value);
    this.statusFilterState.set(option?.value ?? null);
    this.clearHiddenSelections();
  }

  setPriorityFilter(value: string): void {
    if (this.editingTaskId !== null) {
      return;
    }

    const option = this.priorityOptions.find(option => option.value === value);
    this.priorityFilterState.set(option?.value ?? null);
    this.clearHiddenSelections();
  }

  resetFilters(): void {
    if (this.editingTaskId !== null) {
      return;
    }

    this.clearFilterStates();
    this.clearHiddenSelections();
  }

  private clearFilterStates(): void {
    this.searchState.set('');
    this.statusFilterState.set(null);
    this.priorityFilterState.set(null);
    this.assignedFilterState.set(null);
    this.requesterFilterState.set(null);
    this.dueFilterState.set(null);
  }

  setSearchQuery(query: string): void {
    // Do not hide an inline editor while unsaved changes exist.
    if (this.editingTaskId !== null) {
      return;
    }

    this.searchState.set(query);
    this.clearHiddenSelections();
  }

  clearSearch(): void {
    this.setSearchQuery('');
  }

  private clearHiddenSelections(): void {
    const visibleIds = new Set(this.visibleTasks().map(task => task.id));

    // Prevent invisible rows from participating in a bulk deletion.
    for (const [id, control] of this.taskSelectionControls) {
      if (!visibleIds.has(id) && control.value) {
        control.setValue(false);
      }
    }
  }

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

  // Refresh calendar-based counts and filters after midnight, even without
  // a task change. Keep the timer outside Angular and clean it up on destroy.
  this.dashboardZone.runOutsideAngular(() => {
    const timer = setInterval(() => this.refreshDashboardDate(), 30_000);
    this.dashboardDestroyRef.onDestroy(() => clearInterval(timer));
  });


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

  importTasks(imported: readonly TaskInterface[]): void {
    if (this.editingTaskId !== null || this.createTaskDialogVisible) return;
    try {
      const count = this.taskService.mergeImportedTasks(imported);
      this.refreshTasks();
      this.messageService.add({
        severity: 'success',
        summary: this.translateService.instant('TRANSFER.IMPORT_SUCCESS'),
        detail: this.translateService.instant('TRANSFER.IMPORT_DETAIL', { count })
      });
    } catch {
      this.messageService.add({
        severity: 'error',
        summary: this.translateService.instant('TRANSFER.IMPORT_ERROR'),
        detail: this.translateService.instant('TRANSFER.IMPORT_STORAGE_ERROR')
      });
    }
  }

  replaceTasks(imported: readonly TaskInterface[]): void {
    if (this.editingTaskId !== null || this.createTaskDialogVisible) return;
    let count: number;
    try {
      count = this.taskService.replaceImportedTasks(imported);
    } catch {
      this.messageService.add({
        severity: 'error',
        summary: this.translateService.instant('TRANSFER.IMPORT_ERROR'),
        detail: this.translateService.instant('TRANSFER.IMPORT_STORAGE_ERROR')
      });
      return;
    }

    // Old row selections must never affect tasks from the restored backup.
    this.taskSelectionControls.clear();
    this.clearFilterStates();
    this.refreshTasks();
    if (this.selectedTaskId !== null && !this.tasks.some(task => task.id === this.selectedTaskId)) {
      this.selectedTaskId = null;
      this.router.navigate(['/'], { replaceUrl: true });
    }
    this.messageService.add({
      severity: 'success',
      summary: this.translateService.instant('TRANSFER.REPLACE_SUCCESS'),
      detail: this.translateService.instant('TRANSFER.REPLACE_DETAIL', { count })
    });
  }

  private nextTaskId(): number {
    const ids = new Set(this.tasks.map(task => task.id));
    let id = Date.now();
    while (ids.has(id)) id++;
    return id;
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
        this.nextTaskId(),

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
      this.visibleTasks().filter(task =>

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
