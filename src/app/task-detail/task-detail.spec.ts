import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
  Router,
  ParamMap
} from '@angular/router';

import { provideNoopAnimations } from '@angular/platform-browser/animations';

import {
  MessageService,
  ConfirmationService
} from 'primeng/api';

import { BehaviorSubject } from 'rxjs';

import { TaskDetail } from './task-detail';

import { TaskService } from '../services/task';

import {
  TaskInterface,
  TaskStatus,
  TaskPriority
} from '../task.model';

import { vi } from 'vitest';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { By } from '@angular/platform-browser';

describe('TaskDetail', () => {

  let component: TaskDetail;

  let fixture: ComponentFixture<TaskDetail>;

  let taskService: TaskService;

  let routeParams: BehaviorSubject<ParamMap>;

  // ============================================================
  // TEST DATA
  // ============================================================

  const testTask: TaskInterface = {

    id: 123,

    name: 'Test Task',

    description: 'Test Description',

    email: 'test@example.com',

    creationDate: new Date(2026, 11, 8),

    dueDate: new Date(2026, 11, 18),

    status: TaskStatus.Pending,

    priority: TaskPriority.Medium,

    assignedTo: 'Benjamin',

    taskFrom: 'Development'

  };


  // ============================================================
  // TEST SETUP
  // ============================================================

  beforeEach(async () => {

  localStorage.removeItem('tasks');

  localStorage.removeItem('theme');
  localStorage.removeItem('language');

  routeParams = new BehaviorSubject<ParamMap>(
    convertToParamMap({
      id: '123'
    })
  );

  await TestBed.configureTestingModule({

      imports: [
        TaskDetail
      ],

      providers: [

        provideRouter([]),

        provideTranslateService({ fallbackLang: 'en' }),

        provideNoopAnimations(),

        MessageService,

        ConfirmationService,


          {
  provide: ActivatedRoute,

  useValue: {

    paramMap: routeParams.asObservable()

  }
}

      ]

    }).compileComponents();


    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
  "APP": {
    "TASK_MANAGER": "Task Manager"
  },
  "DETAIL": {
    "BACK": "Back to task overview",
    "HEADING": "Task Details",
    "EDIT": "Edit Task",
    "ID": "Task ID",
    "ASSIGNED_TO": "Assigned to",
    "CREATION_DATE": "Creation date",
    "NO_DESCRIPTION": "No description available.",
    "DELETE": "Delete Task",
    "REOPEN": "Reopen Task",
    "COMPLETE": "Complete Task",
    "SAVE": "Save Changes",
    "PRIORITY": "{{priority}} Priority"
  },
  "OVERVIEW": {
    "CURRENT_TASK_ID": "Current Task-ID from the URL:",
    "TITLE": "Task title",
    "DESCRIPTION": "Description",
    "EMAIL": "E-Mail",
    "PRIORITY": "Priority",
    "ASSIGNED_TO": "Assign to",
    "TASK_FROM": "Task from",
    "DUE_DATE": "Due date",
    "STATUS": "Status",
    "ACTIONS": "Actions",
    "EMPTY": "No tasks available yet.",
    "ADD": "Add Task",
    "DETAILS": "View Task Details",
    "EDIT": "Edit",
    "DELETE": "Delete",
    "SAVE": "Save",
    "CANCEL": "Cancel",
    "REOPEN": "Reopen",
    "COMPLETE": "Complete"
  },
  "THEME": {
    "LIGHT": "Light Mode",
    "DARK": "Dark Mode"
  },
  "MESSAGES": {
    "INVALID_ID": "Invalid Task ID",
    "INVALID_ID_DETAIL": "The URL does not contain a valid task ID.",
    "NOT_FOUND": "Task Not Found",
    "INVALID_ENTRY": "Invalid entry",
    "CHECK_FIELDS": "Please check the mandatory fields and the email address.",
    "EMPTY_TITLE": "The Task title must not be empty.",
    "SUCCESS": "Success",
    "ADDED": "Task was added.",
    "SAVED": "Saved",
    "UPDATED": "Task was updated.",
    "COMPLETED": "Completed",
    "REOPENED": "Reopened",
    "COMPLETED_DETAIL": "Task was completed.",
    "REOPENED_DETAIL": "Task was reopened.",
    "DELETED": "Deleted",
    "DELETED_DETAIL": "Task was deleted.",
    "NOT_FOUND_DETAIL": "No task with ID {{id}} exists.",
    "BULK_DELETED": "Number of tasks deleted: {{count}}."
  },
  "DIALOG": {
    "BULK_DELETE": "Bulk deletion",
    "YES": "Yes",
    "NO": "No",
    "BULK_DELETE_MESSAGE": "Do you really want to delete the selected tasks ({{count}})?",
    "DELETE_TASK": "Delete Task",
    "DELETE_TASK_MESSAGE": "Are you sure you want to delete this task?",
    "UNSAVED_CHANGES": "Unsaved Changes",
    "UNSAVED_CHANGES_MESSAGE": "You have unsaved changes. Are you sure you want to leave this page?",
    "LEAVE": "Leave",
    "STAY": "Stay"
  },
  "PRIORITY": {
    "low": "Low",
    "medium": "Medium",
    "high": "High"
  },
  "STATUS": {
    "pending": "Pending",
    "in_progress": "In Progress",
    "completed": "Completed"
  },
  "PLACEHOLDER": {
    "TITLE": "Enter Task title",
    "DESCRIPTION": "Enter description",
    "EMAIL": "Enter email address",
    "NAME": "Enter name or department",
    "DATE": "Select date"
  },
  "VALIDATION": {
    "TITLE_REQUIRED": "Task title is required.",
    "EMAIL_REQUIRED": "Email address is required.",
    "EMAIL_INVALID": "Please enter a valid email address."
  }
});
    translate.setTranslation('fr', {
  "DETAIL": {
    "BACK": "Retour à la liste des tâches",
    "HEADING": "Détails de la tâche",
    "EDIT": "Modifier la tâche",
    "ID": "Identifiant de la tâche",
    "ASSIGNED_TO": "Attribuée à",
    "CREATION_DATE": "Date de création",
    "NO_DESCRIPTION": "Aucune description disponible.",
    "DELETE": "Supprimer la tâche",
    "REOPEN": "Rouvrir la tâche",
    "COMPLETE": "Terminer la tâche",
    "SAVE": "Enregistrer les modifications",
    "PRIORITY": "Priorité : {{priority}}"
  },
  "THEME": {
    "LIGHT": "Mode clair",
    "DARK": "Mode sombre"
  },
  "STATUS": {
    "pending": "En attente",
    "in_progress": "En cours",
    "completed": "Terminée"
  },
  "PRIORITY": {
    "low": "Faible",
    "medium": "Moyenne",
    "high": "Élevée"
  },
  "MESSAGES": {
    "INVALID_ID": "Identifiant de tâche invalide",
    "INVALID_ID_DETAIL": "L’URL ne contient pas d’identifiant de tâche valide.",
    "NOT_FOUND": "Tâche introuvable",
    "INVALID_ENTRY": "Saisie invalide",
    "CHECK_FIELDS": "Veuillez vérifier les champs obligatoires et l’adresse e-mail.",
    "EMPTY_TITLE": "Le titre de la tâche ne doit pas être vide.",
    "SUCCESS": "Succès",
    "ADDED": "La tâche a été ajoutée.",
    "SAVED": "Enregistré",
    "UPDATED": "La tâche a été mise à jour.",
    "COMPLETED": "Terminée",
    "REOPENED": "Rouverte",
    "COMPLETED_DETAIL": "La tâche a été terminée.",
    "REOPENED_DETAIL": "La tâche a été rouverte.",
    "DELETED": "Suppression",
    "DELETED_DETAIL": "La tâche a été supprimée.",
    "NOT_FOUND_DETAIL": "Aucune tâche avec l’identifiant {{id}} n’existe.",
    "BULK_DELETED": "Nombre de tâches supprimées : {{count}}."
  },
  "DIALOG": {
    "BULK_DELETE": "Suppression multiple",
    "YES": "Oui",
    "NO": "Non",
    "BULK_DELETE_MESSAGE": "Voulez-vous vraiment supprimer les tâches sélectionnées ({{count}}) ?",
    "DELETE_TASK": "Supprimer la tâche",
    "DELETE_TASK_MESSAGE": "Voulez-vous vraiment supprimer cette tâche ?",
    "UNSAVED_CHANGES": "Modifications non enregistrées",
    "UNSAVED_CHANGES_MESSAGE": "Vous avez des modifications non enregistrées. Voulez-vous vraiment quitter cette page ?",
    "LEAVE": "Quitter",
    "STAY": "Rester"
  }
});

    taskService =
      TestBed.inject(TaskService);


    taskService.addTask({
      ...testTask
    });


    fixture =
      TestBed.createComponent(TaskDetail);


    component =
      fixture.componentInstance;


    fixture.detectChanges();

  });


  // ============================================================
  // TEST CLEANUP
  // ============================================================

  afterEach(() => {

    vi.restoreAllMocks();

    TestBed.resetTestingModule();

    localStorage.removeItem('tasks');

    localStorage.removeItem('theme');
  localStorage.removeItem('language');

    document.documentElement.classList.remove('app-dark');
    document.documentElement.lang = 'en';

  });


  // ============================================================
  // COMPONENT INITIALIZATION
  // ============================================================

  it('should create', () => {

    expect(component).toBeTruthy();

  });


  it('should load the task from the route parameter', () => {

    expect(component.task?.id).toBe(123);

    expect(component.task?.name).toBe('Test Task');

  });


  it('should start in view mode', () => {

    expect(component.isEditing).toBe(false);

  });

    // ============================================================
  // EDIT MODE
  // ============================================================

  it('should enter edit mode', () => {

    component.startEdit();

    expect(component.isEditing).toBe(true);

  });


  it('should populate the edit form with task data', () => {

    component.startEdit();

    const formValue = component.editForm.getRawValue();

    expect(formValue.title).toBe(testTask.name);

    expect(formValue.description).toBe(testTask.description);

    expect(formValue.email).toBe(testTask.email);

    expect(formValue.priority).toBe(testTask.priority);

    expect(formValue.status).toBe(testTask.status);

    expect(formValue.assignedTo).toBe(testTask.assignedTo);

    expect(formValue.taskFrom).toBe(testTask.taskFrom);

    expect(formValue.dueDate).toEqual(testTask.dueDate);

  });


  // ============================================================
  // CANCEL EDIT
  // ============================================================

  it('should discard changes when cancelling edit mode', () => {

    component.startEdit();

    component.editForm.controls.title.setValue(
      'Unsaved Task Title'
    );

    component.cancelEdit();

    expect(component.isEditing).toBe(false);

    expect(component.task?.name).toBe(testTask.name);

    expect(taskService.getTaskById(123)?.name)
      .toBe(testTask.name);

  });


  // ============================================================
  // SAVE EDIT
  // ============================================================

  it('should save changes to an existing task', () => {

    component.startEdit();

    component.editForm.patchValue({

      title: 'Updated Task',

      description: 'Updated Description',

      priority: TaskPriority.High,

      status: TaskStatus.InProgress

    });

    component.saveEdit();

    expect(component.isEditing).toBe(false);

    expect(component.task?.name).toBe('Updated Task');

    expect(component.task?.description)
      .toBe('Updated Description');

    expect(component.task?.priority)
      .toBe(TaskPriority.High);

    expect(component.task?.status)
      .toBe(TaskStatus.InProgress);

    expect(taskService.getTaskById(123)?.name)
      .toBe('Updated Task');

  });


  it('should preserve the original task ID', () => {

    component.startEdit();

    component.editForm.controls.title.setValue(
      'Updated Task'
    );

    component.saveEdit();

    expect(component.task?.id).toBe(testTask.id);

  });


  it('should preserve the original creation date', () => {

    component.startEdit();

    component.editForm.controls.title.setValue(
      'Updated Task'
    );

    component.saveEdit();

    expect(component.task?.creationDate)
      .toEqual(testTask.creationDate);

  });


  // ============================================================
  // FORM VALIDATION
  // ============================================================

  it('should prevent saving an empty task title', () => {

    component.startEdit();

    component.editForm.controls.title.setValue('');

    component.saveEdit();

    expect(component.isEditing).toBe(true);

    expect(component.editForm.controls.title.invalid)
      .toBe(true);

    expect(taskService.getTaskById(123)?.name)
      .toBe(testTask.name);

  });


  it('should prevent saving a whitespace-only title', () => {

    component.startEdit();

    component.editForm.controls.title.setValue('   ');

    component.saveEdit();

    expect(component.isEditing).toBe(true);

    expect(taskService.getTaskById(123)?.name)
      .toBe(testTask.name);

  });


  it('should prevent saving an invalid email address', () => {

    component.startEdit();

    component.editForm.controls.email.setValue(
      'invalid-email'
    );

    component.saveEdit();

    expect(component.isEditing).toBe(true);

    expect(component.editForm.controls.email.invalid)
      .toBe(true);

    expect(taskService.getTaskById(123)?.email)
      .toBe(testTask.email);

  });


  // ============================================================
  // OPTIONAL FIELDS
  // ============================================================

  it('should remove empty optional fields', () => {

    component.startEdit();

    component.editForm.patchValue({

      assignedTo: '',

      taskFrom: ''

    });

    component.saveEdit();

    expect(component.task?.assignedTo)
      .toBeUndefined();

    expect(component.task?.taskFrom)
      .toBeUndefined();

    expect(taskService.getTaskById(123)?.assignedTo)
      .toBeUndefined();

    expect(taskService.getTaskById(123)?.taskFrom)
      .toBeUndefined();

  });


  it('should allow removing the due date', () => {

    component.startEdit();

    component.editForm.controls.dueDate.setValue(null);

    component.saveEdit();

    expect(component.task?.dueDate).toBeNull();

    expect(taskService.getTaskById(123)?.dueDate)
      .toBeNull();

  });


  // ============================================================
  // COMPLETE / REOPEN
  // ============================================================

  it('should complete a pending task', () => {

    component.toggleTask();

    expect(component.task?.status)
      .toBe(TaskStatus.Completed);

    expect(component.isCompleted).toBe(true);

    expect(taskService.getTaskById(123)?.status)
      .toBe(TaskStatus.Completed);

  });


  it('should reopen a completed task', () => {

    component.toggleTask();

    component.toggleTask();

    expect(component.task?.status)
      .toBe(TaskStatus.Pending);

    expect(component.isCompleted).toBe(false);

    expect(taskService.getTaskById(123)?.status)
      .toBe(TaskStatus.Pending);

  });


  // ============================================================
  // UNSAVED CHANGES
  // ============================================================

  it('should detect unsaved changes', () => {

    component.startEdit();

    expect(component.hasUnsavedChanges()).toBe(false);

    component.editForm.controls.title.setValue(
      'Unsaved Task Title'
    );

    component.editForm.controls.title.markAsDirty();

    expect(component.hasUnsavedChanges()).toBe(true);

    component.cancelEdit();

    expect(component.hasUnsavedChanges()).toBe(false);

  });

    // ============================================================
  // DELETE TASK
  // ============================================================

  it('should request confirmation before deleting a task', () => {

    const confirmationService =
      TestBed.inject(ConfirmationService);

    const confirmSpy =
      vi.spyOn(confirmationService, 'confirm');

    component.deleteTask();

    expect(confirmSpy).toHaveBeenCalledTimes(1);

    expect(confirmSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        header: 'Delete Task'
      })
    );

    expect(taskService.getTaskById(123))
      .toBeDefined();

  });


  it('should preserve the task when deletion is rejected', () => {

    const confirmationService =
      TestBed.inject(ConfirmationService);

    const confirmSpy =
      vi.spyOn(confirmationService, 'confirm');

    component.deleteTask();

    const confirmation =
      confirmSpy.mock.calls[0][0];

    confirmation.reject?.();

    expect(taskService.getTaskById(123))
      .toBeDefined();

    expect(component.task?.id).toBe(123);

  });


  it('should delete the task when deletion is confirmed', () => {

    const confirmationService =
      TestBed.inject(ConfirmationService);

    const confirmSpy =
      vi.spyOn(confirmationService, 'confirm');

    vi.spyOn(
      TestBed.inject(Router),
      'navigate'
    ).mockResolvedValue(true);

    component.deleteTask();

    const confirmation =
      confirmSpy.mock.calls[0][0];

    confirmation.accept?.();

    expect(taskService.getTaskById(123))
      .toBeUndefined();

    expect(component.task)
      .toBeUndefined();

  });


  it('should navigate to the overview after deleting a task', () => {

    const confirmSpy = vi.spyOn(
      TestBed.inject(ConfirmationService),
      'confirm'
    );

    const navigateSpy = vi.spyOn(
      TestBed.inject(Router),
      'navigate'
    ).mockResolvedValue(true);

    component.deleteTask();

    const confirmation =
      confirmSpy.mock.calls[0][0];

    confirmation.accept?.();

    expect(navigateSpy).toHaveBeenCalledWith(
      ['/'],
      {
        replaceUrl: true
      }
    );

  });


  it('should prevent deletion while editing', () => {

    const confirmSpy = vi.spyOn(
      TestBed.inject(ConfirmationService),
      'confirm'
    );

    component.startEdit();

    component.deleteTask();

    expect(confirmSpy).not.toHaveBeenCalled();

    expect(taskService.getTaskById(123))
      .toBeDefined();

  });


  it('should prevent status changes while editing', () => {

    component.startEdit();

    component.toggleTask();

    expect(component.task?.status)
      .toBe(TaskStatus.Pending);

    expect(taskService.getTaskById(123)?.status)
      .toBe(TaskStatus.Pending);

  });


  // ============================================================
  // UNSAVED CHANGES GUARD
  // ============================================================

  it('should allow navigation without unsaved changes', () => {

    expect(component.canDeactivate())
      .toBe(true);

    component.startEdit();

    expect(component.canDeactivate())
      .toBe(true);

  });


  it('should prevent navigation when the user chooses Stay', async () => {

    const confirmSpy = vi.spyOn(
      TestBed.inject(ConfirmationService),
      'confirm'
    );

    component.startEdit();

    component.editForm.controls.title.setValue(
      'Unsaved Task Title'
    );

    component.editForm.controls.title.markAsDirty();

    const result = component.canDeactivate();

    const confirmation =
      confirmSpy.mock.calls[0][0];

    expect(confirmation.key)
      .toBe('unsavedChanges');

    confirmation.reject?.();

    expect(await result).toBe(false);

    expect(component.isEditing).toBe(true);

    expect(component.editForm.controls.title.value)
      .toBe('Unsaved Task Title');

  });


  it('should allow navigation when the user chooses Leave', async () => {

    const confirmSpy = vi.spyOn(
      TestBed.inject(ConfirmationService),
      'confirm'
    );

    component.startEdit();

    component.editForm.controls.title.setValue(
      'Unsaved Task Title'
    );

    component.editForm.controls.title.markAsDirty();

    const result = component.canDeactivate();

    const confirmation =
      confirmSpy.mock.calls[0][0];

    confirmation.accept?.();

    expect(await result).toBe(true);

    expect(taskService.getTaskById(123)?.name)
      .toBe(testTask.name);

  });


  // ============================================================
  // BROWSER UNLOAD PROTECTION
  // ============================================================

  it('should not prevent browser unload without unsaved changes', () => {

    const event = new Event('beforeunload', {
      cancelable: true
    }) as BeforeUnloadEvent;

    const preventDefaultSpy =
      vi.spyOn(event, 'preventDefault');

    component.onBeforeUnload(event);

    expect(preventDefaultSpy)
      .not.toHaveBeenCalled();

  });


  it('should prevent browser unload with unsaved changes', () => {

    component.startEdit();

    component.editForm.controls.title.setValue(
      'Unsaved Task Title'
    );

    component.editForm.controls.title.markAsDirty();

    const event = new Event('beforeunload', {
      cancelable: true
    }) as BeforeUnloadEvent;

    const preventDefaultSpy =
      vi.spyOn(event, 'preventDefault');

    component.onBeforeUnload(event);

    expect(preventDefaultSpy)
      .toHaveBeenCalled();

    expect(event.defaultPrevented)
      .toBe(true);

  });
    // ============================================================
  // INVALID TASK IDS
  // ============================================================

  it('should reject a non-numeric task ID', () => {

    const messageSpy = vi.spyOn(
      TestBed.inject(MessageService),
      'add'
    );

    const navigateSpy = vi.spyOn(
      TestBed.inject(Router),
      'navigate'
    ).mockResolvedValue(true);

    routeParams.next(
      convertToParamMap({
        id: 'abc'
      })
    );

    expect(component.task).toBeUndefined();

    expect(messageSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        severity: 'warn',
        summary: 'Invalid Task ID'
      })
    );

    expect(navigateSpy).toHaveBeenCalledWith(
      ['/'],
      { replaceUrl: true }
    );

  });


  it('should reject a negative task ID', () => {

    const navigateSpy = vi.spyOn(
      TestBed.inject(Router),
      'navigate'
    ).mockResolvedValue(true);

    routeParams.next(
      convertToParamMap({
        id: '-1'
      })
    );

    expect(component.task).toBeUndefined();

    expect(navigateSpy).toHaveBeenCalled();

  });


  it('should reject zero as a task ID', () => {

    const navigateSpy = vi.spyOn(
      TestBed.inject(Router),
      'navigate'
    ).mockResolvedValue(true);

    routeParams.next(
      convertToParamMap({
        id: '0'
      })
    );

    expect(component.task).toBeUndefined();

    expect(navigateSpy).toHaveBeenCalled();

  });


  it('should reject a decimal task ID', () => {

    const navigateSpy = vi.spyOn(
      TestBed.inject(Router),
      'navigate'
    ).mockResolvedValue(true);

    routeParams.next(
      convertToParamMap({
        id: '1.5'
      })
    );

    expect(component.task).toBeUndefined();

    expect(navigateSpy).toHaveBeenCalled();

  });


  // ============================================================
  // TASK NOT FOUND
  // ============================================================

  it('should redirect when the requested task does not exist', () => {

    const messageSpy = vi.spyOn(
      TestBed.inject(MessageService),
      'add'
    );

    const navigateSpy = vi.spyOn(
      TestBed.inject(Router),
      'navigate'
    ).mockResolvedValue(true);

    routeParams.next(
      convertToParamMap({
        id: '999'
      })
    );

    expect(component.task).toBeUndefined();

    expect(messageSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        severity: 'warn',
        summary: 'Task Not Found'
      })
    );

    expect(navigateSpy).toHaveBeenCalledWith(
      ['/'],
      { replaceUrl: true }
    );

  });


  // ============================================================
  // TASK ID CHANGES
  // ============================================================

  it('should load another task when the route ID changes', () => {

    taskService.addTask({

      ...testTask,

      id: 456,

      name: 'Second Task'

    });

    routeParams.next(
      convertToParamMap({
        id: '456'
      })
    );

    expect(component.task?.id).toBe(456);

    expect(component.task?.name).toBe('Second Task');

  });


  it('should reset edit mode after an allowed task ID change', () => {

    taskService.addTask({

      ...testTask,

      id: 456,

      name: 'Second Task'

    });

    component.startEdit();

    component.editForm.controls.title.setValue(
      'Unsaved Task Title'
    );

    component.editForm.controls.title.markAsDirty();

    routeParams.next(
      convertToParamMap({
        id: '456'
      })
    );

    expect(component.task?.id).toBe(456);

    expect(component.isEditing).toBe(false);

    expect(component.editForm.dirty).toBe(false);

    expect(taskService.getTaskById(123)?.name)
      .toBe(testTask.name);

    component.startEdit();

    expect(component.editForm.controls.title.value)
      .toBe('Second Task');

  });


  it('should preserve edit mode when the same task ID is emitted', () => {

    component.startEdit();

    component.editForm.controls.title.setValue(
      'Unsaved Task Title'
    );

    component.editForm.controls.title.markAsDirty();

    routeParams.next(
      convertToParamMap({
        id: '123'
      })
    );

    expect(component.task?.id).toBe(123);

    expect(component.isEditing).toBe(true);

    expect(component.editForm.dirty).toBe(true);

    expect(component.editForm.controls.title.value)
      .toBe('Unsaved Task Title');

  });

it('should switch the task detail language without changing task data', () => {

  const languageSelect = fixture.debugElement.query(
    By.css('app-language-selector p-select')
  );

  expect(languageSelect).toBeTruthy();

  languageSelect.triggerEventHandler('ngModelChange', 'fr');

  fixture.detectChanges();

  expect(component.language()).toBe('fr');

  expect(localStorage.getItem('language')).toBe('fr');

  expect(fixture.nativeElement.textContent)
    .toContain('Détails de la tâche');

  expect(component.task?.name).toBe(testTask.name);

  languageSelect.triggerEventHandler('ngModelChange', 'en');

  fixture.detectChanges();

  expect(component.language()).toBe('en');

  expect(fixture.nativeElement.textContent)
    .toContain('Task Details');

  expect(component.task?.name).toBe(testTask.name);

});

it('should display the delete confirmation in French', () => {

  component.languageService.setLanguage('fr');

  const confirmSpy = vi.spyOn(
    TestBed.inject(ConfirmationService),
    'confirm'
  );

  component.deleteTask();

  expect(confirmSpy).toHaveBeenCalledWith(
    expect.objectContaining({
      header: 'Supprimer la tâche',
      acceptLabel: 'Oui',
      rejectLabel: 'Non'
    })
  );

});

});
