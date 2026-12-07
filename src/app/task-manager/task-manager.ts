import {
  Component,
  OnInit,
  signal,
  computed,
  effect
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
    ConfirmDialogModule
  ],

  templateUrl: './task-manager.html',

  styleUrls: ['./task-manager.css']
})
export class TaskManagerComponent implements OnInit {


  // ============================================================
  // THEME SIGNAL
  // ============================================================

  theme = signal<'light' | 'dark'>(
    localStorage.getItem('theme') === 'dark'
      ? 'dark'
      : 'light'
        // ? : – the so-called ternary operator, a shorthand form of an if/else statement.
  );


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
      ? 'Light Mode'
      : 'Dark Mode'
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
      label: 'Low',
      value: TaskPriority.Low
    },
    {
      label: 'Medium',
      value: TaskPriority.Medium
    },
    {
      label: 'High',
      value: TaskPriority.High
    }
  ];

  // ============================================================
  // STATUS OPTIONS
  // ============================================================

  statusOptions = [
    {
      label: 'Pending',
      value: TaskStatus.Pending
    },
    {
      label: 'In Progress',
      value: TaskStatus.InProgress
    },
    {
      label: 'Completed',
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
  TaskStatus = TaskStatus;

  // ============================================================
  // DEPENDENCY INJECTION
  // ============================================================

  constructor(
  private messageService: MessageService,
  private confirmationService: ConfirmationService,
  private route: ActivatedRoute,
  private taskService: TaskService,
  private router: Router
) {

  effect(() => {

    localStorage.setItem(
      'theme',
      this.theme()
    );

  });

}


  // ============================================================
  // TOGGLE THEME
  // ============================================================

  toggleTheme(): void {

    this.theme.update(current =>
      current === 'light'
        ? 'dark'
        : 'light'
         // ? : – the so-called ternary operator, a shorthand form of an if/else statement.
    );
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

        summary: 'Invalid Task ID',

        detail:
          'The URL does not contain a valid task ID.'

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

          summary: 'Task Not Found',

          detail:
            `No task with ID ${this.selectedTaskId} exists.`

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
  // ADD TASK
  // ============================================================

  addTask(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();


      this.messageService.add({
        severity: 'warn',
        summary: 'Invalid entry',
        detail:
          'Please check the mandatory fields and the email address.'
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
        summary: 'Invalid entry',
        detail:
          'The Task title must not be empty.'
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
      summary: 'successful',
      detail: 'Task was added.'
    });

    this.resetTaskForm();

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
        summary: 'Invalid entry',
        detail:
          'Please check the mandatory fields and the email address.'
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
        summary: 'Invalid entry',
        detail:
          'The Task title must not be empty.'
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
      summary: 'Saved',
      detail: 'Task was updated.'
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
          ? 'Completed'
          : 'Reopend',
            // ? : – the so-called ternary operator, a shorthand form of an if/else statement.
      detail:
        newStatus === TaskStatus.Completed
          ? 'Task was completed.'
          : 'Task was reopened.'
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
          'Bulk deletion',

        message:
          `Would you really like to delete ${selectedTasks.length} selected Task(s) ?`,

          icon:
          'pi pi-exclamation-triangle',
        acceptLabel:
          'Yes',

          rejectLabel:
          'No',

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
            summary: 'Deleted',
            detail:
              `${selectedTasks.length} Task(s) was/were deletd.`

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
      summary: 'Deleted',
      detail: 'Task was deleted.'

    });

  }

}