import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  ActivatedRoute,
  convertToParamMap
} from '@angular/router';

import { of } from 'rxjs';

import {
  MessageService,
  ConfirmationService
} from 'primeng/api';

import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { TaskManagerComponent } from './task-manager';
import { TaskService } from '../services/task';
import { TaskInterface, TaskPriority, TaskStatus } from '../task.model';

import { LanguageService } from '../services/language';

import { By } from '@angular/platform-browser';

import { provideNoopAnimations } from '@angular/platform-browser/animations';

describe('TaskManagerComponent', () => {

  let component: TaskManagerComponent;

  let fixture: ComponentFixture<TaskManagerComponent>;
  let storedTasks: TaskInterface[];


  // ============================================================
  // TEST SETUP
  // ============================================================

  beforeEach(async () => {

    storedTasks = [];

    await TestBed.configureTestingModule({

      imports: [
        TaskManagerComponent
      ],

      providers: [

  provideNoopAnimations(),

  MessageService,

  ConfirmationService,

        {
          provide: TaskService,
          useValue: {
            getTasks: () => [...storedTasks],
            addTask: (task: TaskInterface) => storedTasks.push(task)
          }
        },

        provideTranslateService({
          fallbackLang: 'en',
          lang: 'en'
        }),

        {
          provide: ActivatedRoute,

          useValue: {

            paramMap: of(
              convertToParamMap({})
            )

          }
        }

      ]

    }).compileComponents();

    fixture = TestBed.createComponent(TaskManagerComponent);

    component = fixture.componentInstance;

    fixture.detectChanges();

  });


  // ============================================================
  // COMPONENT INITIALIZATION
  // ============================================================

  it('should create', () => {

    expect(component).toBeTruthy();

  });

  it('should initially hide the creation dialog', () => {
    expect(component.createTaskDialogVisible).toBe(false);
    expect(fixture.nativeElement.querySelector('#taskTitle')).toBeNull();
  });

  it('should open the dialog using the create task button', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector(
      '[data-testid="create-task-button"] button'
    );
    expect(button).toBeTruthy();
    button.click();
    expect(component.createTaskDialogVisible).toBe(true);
  });

  it('should keep the dialog open when required fields are missing', () => {
    component.openCreateTaskDialog();
    component.addTask();

    expect(component.createTaskDialogVisible).toBe(true);
    expect(component.taskForm.controls.title.touched).toBe(true);
    expect(component.taskForm.controls.email.touched).toBe(true);
    expect(storedTasks.length).toBe(0);
  });

  it('should keep the dialog open for an invalid email', () => {
    component.openCreateTaskDialog();
    component.taskForm.patchValue({ title: 'Test task', email: 'invalid' });
    component.addTask();

    expect(component.createTaskDialogVisible).toBe(true);
    expect(storedTasks.length).toBe(0);
  });

  it('should reject a whitespace-only title', () => {
    component.openCreateTaskDialog();
    component.taskForm.patchValue({ title: '   ', email: 'test@example.com' });
    component.addTask();

    expect(component.createTaskDialogVisible).toBe(true);
    expect(storedTasks.length).toBe(0);
  });

  it('should save a valid task, update the list and close the dialog', () => {
    component.openCreateTaskDialog();
    component.taskForm.patchValue({
      title: '  Test task  ',
      email: 'test@example.com',
      priority: TaskPriority.High
    });
    component.addTask();

    expect(storedTasks.length).toBe(1);
    expect(component.tasks[0].name).toBe('Test task');
    expect(component.tasks[0].status).toBe(TaskStatus.Pending);
    expect(component.tasks[0].priority).toBe(TaskPriority.High);
    expect(component.createTaskDialogVisible).toBe(false);
    expect(component.taskForm.controls.title.value).toBe('');
    expect(component.taskForm.controls.priority.value).toBe(TaskPriority.Medium);
  });

  it('should discard unsaved input when cancelled', () => {
    component.openCreateTaskDialog();
    component.taskForm.patchValue({ title: 'Draft', email: 'test@example.com' });
    component.closeCreateTaskDialog();

    expect(component.createTaskDialogVisible).toBe(false);
    expect(storedTasks.length).toBe(0);
    component.openCreateTaskDialog();
    expect(component.taskForm.controls.title.value).toBe('');
    expect(component.taskForm.controls.email.value).toBe('');
    expect(component.taskForm.pristine).toBe(true);
    expect(component.taskForm.untouched).toBe(true);
  });

  it('should discard unsaved input when the dialog emits a close event', () => {
    component.openCreateTaskDialog();
    component.taskForm.patchValue({ title: 'Draft' });
    component.onCreateTaskDialogVisibilityChange(false);

    expect(component.createTaskDialogVisible).toBe(false);
    expect(component.taskForm.controls.title.value).toBe('');
    expect(storedTasks.length).toBe(0);
  });


  // ============================================================
  // COMPACT TABLE AND ACCESSIBLE ICON ACTIONS
  // ============================================================

  function createTestTask(description = 'Example description'): TaskInterface {
    component.openCreateTaskDialog();
    component.taskForm.patchValue({
      title: 'Test task',
      email: 'test@example.com',
      description
    });
    component.addTask();
    fixture.detectChanges();
    return component.tasks[0];
  }

  function rowActionButtons(): HTMLButtonElement[] {
    return Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>(
        '[data-testid="task-row-actions"] button'
      )
    );
  }

  it('should render four icon-only actions with accessible names', () => {
    createTestTask();

    const buttons = rowActionButtons();

    expect(buttons.length).toBe(4);
    for (const button of buttons) {
      expect(button.textContent?.trim()).toBe('');
      expect(button.getAttribute('aria-label')).toBeTruthy();
      expect(button.querySelector('.p-button-icon')).toBeTruthy();
    }
  });

  it('should translate action titles and accessible names when language changes', async () => {

  const translate = TestBed.inject(TranslateService);

  const languageService = TestBed.inject(LanguageService);

  const previousLanguage = languageService.language();

  translate.setTranslation('en', {
    OVERVIEW: {
      DETAILS: 'View Task Details',
      EDIT: 'Edit',
      COMPLETE: 'Complete',
      DELETE: 'Delete'
    }
  }, true);

  translate.setTranslation('fr', {
    OVERVIEW: {
      DETAILS: 'Voir les détails de la tâche',
      EDIT: 'Modifier',
      COMPLETE: 'Terminer',
      DELETE: 'Supprimer'
    }
  }, true);

  try {

    languageService.setLanguage('en');

    createTestTask();

    await fixture.whenStable();

    fixture.detectChanges();

    const expectedEnglish = [
      'View Task Details',
      'Edit',
      'Complete',
      'Delete'
    ];

    expect(
      rowActionButtons().map(
        button => button.getAttribute('aria-label')
      )
    ).toEqual(expectedEnglish);


    languageService.setLanguage('fr');

    await fixture.whenStable();

    fixture.detectChanges();

    const expectedFrench = [
      'Voir les détails de la tâche',
      'Modifier',
      'Terminer',
      'Supprimer'
    ];

    expect(
      rowActionButtons().map(
        button => button.getAttribute('aria-label')
      )
    ).toEqual(expectedFrench);


    const hosts = (fixture.nativeElement as HTMLElement)
      .querySelectorAll('[data-testid="task-row-actions"] p-button');

    expect(
      Array.from(hosts).map(
        host => host.getAttribute('title')
      )
    ).toEqual(expectedFrench);

  } finally {

    languageService.setLanguage(previousLanguage);

  }

});

  it('should display the reopen icon for completed tasks', () => {
    const task = createTestTask();
    component.tasks = [{ ...task, status: TaskStatus.Completed }];
    fixture.detectChanges();

    const button = rowActionButtons()[2];
    expect(button.querySelector('.pi-undo')).toBeTruthy();
    expect(button.getAttribute('aria-label')).toBeTruthy();
  });

  it('should open and cancel inline editing using icon-only actions', () => {
    const task = createTestTask();

    rowActionButtons()[1].click();
    fixture.detectChanges();
    expect(component.editingTaskId).toBe(task.id);

    const editingButtons = rowActionButtons();
    expect(editingButtons.length).toBe(2);
    expect(editingButtons[0].querySelector('.pi-check')).toBeTruthy();
    expect(editingButtons[1].querySelector('.pi-times')).toBeTruthy();

    editingButtons[1].click();
    fixture.detectChanges();
    expect(component.editingTaskId).toBeNull();
    expect(rowActionButtons().length).toBe(4);
  });

  it('should keep the complete description in the data and editing form', () => {
    const description = 'A very long task description. '.repeat(30).trim();
    const task = createTestTask(description);

    const preview: HTMLElement = fixture.nativeElement.querySelector(
      '.task-description-preview'
    );
    expect(preview).toBeTruthy();
    expect(preview.textContent?.trim()).toBe(description);
    expect(storedTasks[0].description).toBe(description);

    component.startEdit(task.id);
    fixture.detectChanges();

    const editor: HTMLTextAreaElement = fixture.nativeElement.querySelector(
      '.task-description-editor'
    );
    expect(editor.value).toBe(description);
    expect(component.editForm.controls.description.value).toBe(description);
  });

  it('should change the language inside the creation dialog without losing form data', async () => {

  const languageService = TestBed.inject(LanguageService);

  const previousLanguage = languageService.language();

  try {

    languageService.setLanguage('en');

    component.openCreateTaskDialog();

    component.taskForm.patchValue({
      title: 'Test task',
      description: 'Test description',
      email: 'test@example.com',
      priority: TaskPriority.High
    });

    fixture.detectChanges();

    await fixture.whenStable();

    fixture.detectChanges();

    const previousFormValue = component.taskForm.getRawValue();

    const languageSelect = fixture.debugElement.query(
      By.css('[data-testid="create-task-language-selector"] p-select')
    );

    expect(languageSelect).toBeTruthy();

    languageSelect.triggerEventHandler('ngModelChange', 'fr');

    fixture.detectChanges();

    await fixture.whenStable();

    fixture.detectChanges();

    expect(languageService.language()).toBe('fr');

    expect(localStorage.getItem('language')).toBe('fr');

    expect(component.createTaskDialogVisible).toBe(true);

    expect(component.taskForm.getRawValue())
      .toEqual(previousFormValue);

    expect(storedTasks.length).toBe(0);

  } finally {

    component.closeCreateTaskDialog();

    languageService.setLanguage(previousLanguage);

  }

});

});
