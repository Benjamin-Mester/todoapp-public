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
import { TaskTransfer } from '../task-transfer/task-transfer';
import { serializeTaskBackup } from '../task-transfer/task-json';
import { TaskFileDownload } from '../task-transfer/task-file-download';
import { TaskService } from '../services/task';
import { TaskInterface, TaskPriority, TaskStatus } from '../task.model';

import { LanguageService } from '../services/language';

import { By } from '@angular/platform-browser';
import { vi } from 'vitest';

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
            addTask: (task: TaskInterface) => storedTasks.push(task),
            mergeImportedTasks: (tasks: TaskInterface[]) => {
              const ids = new Set(storedTasks.map(task => task.id));
              const additions = tasks.filter(task => !ids.has(task.id));
              storedTasks.push(...additions);
              return additions.length;
            },
            replaceImportedTasks: (tasks: TaskInterface[]) => {
              storedTasks = [...tasks];
              return tasks.length;
            },
            deleteTasks: (ids: number[]) => {
              storedTasks = storedTasks.filter(task => !ids.includes(task.id));
            }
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


  // ============================================================
  // GLOBAL TASK SEARCH
  // ============================================================

  function seedSearchTasks(): void {
    storedTasks = [
      {
        id: 101,
        name: 'Prepare invoice',
        description: 'Check the final amount',
        email: 'alex@example.com',
        assignedTo: 'Alex',
        taskFrom: 'Maria',
        creationDate: new Date(2026, 11, 17),
        dueDate: null,
        status: TaskStatus.Pending,
        priority: TaskPriority.High
      },
      {
        id: 102,
        name: 'Review application',
        description: 'Inspect the code',
        email: 'dev@example.com',
        assignedTo: 'Benjamin',
        creationDate: new Date(2026, 11, 17),
        dueDate: null,
        status: TaskStatus.Pending,
        priority: TaskPriority.Medium
      }
    ];
    component.tasks = [...storedTasks];
    fixture.detectChanges();
  }

  function searchInput(): HTMLInputElement {
    return fixture.nativeElement.querySelector('[data-testid="task-search-input"]');
  }

  function enterSearch(value: string): void {
    const input = searchInput();
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  function registerSearchTranslations(): void {
    const translate = TestBed.inject(TranslateService);
    const language = TestBed.inject(LanguageService).language();

    translate.setTranslation(language, {
      SEARCH: {
        LABEL: 'Search tasks',
        PLACEHOLDER: 'Search tasks...',
        CLEAR: 'Clear search',
        RESULT_COUNT: '{{visible}} of {{total}} tasks',
        NO_RESULTS: 'No matching tasks'
      },
      OVERVIEW: { EMPTY: 'No tasks available yet.' }
    }, true);

    fixture.detectChanges();
  }

  it('should filter rendered rows and show the result count without changing stored tasks', () => {
    seedSearchTasks();
    registerSearchTranslations();

    expect(rowActionButtons().length).toBe(8);

    enterSearch('  ALEX  ');

    expect(component.visibleTasks().map(task => task.id)).toEqual([101]);
    expect(rowActionButtons().length).toBe(4);
    expect(component.tasks.length).toBe(2);
    expect(storedTasks.length).toBe(2);
    expect(fixture.nativeElement.querySelector('[data-testid="task-search-count"]').textContent)
      .toContain('1 of 2 tasks');
  });

  it('should restore all rows when clearing the search', () => {
    seedSearchTasks();
    enterSearch('invoice');

    const clearButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      '[data-testid="clear-task-search"] button'
    );
    clearButton.click();
    fixture.detectChanges();

    expect(component.searchQuery()).toBe('');
    expect(searchInput().value).toBe('');
    expect(component.visibleTasks().length).toBe(2);
    expect(rowActionButtons().length).toBe(8);
  });

  it('should distinguish no search matches from an empty task list', () => {
    seedSearchTasks();
    registerSearchTranslations();
    enterSearch('notfound');

    expect(component.visibleTasks()).toEqual([]);
    expect(fixture.nativeElement.querySelector('[data-testid="task-empty-message"]').textContent)
      .toContain('No matching tasks');

    component.tasks = [];
    component.clearSearch();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-testid="task-empty-message"]').textContent)
      .toContain('No tasks available yet.');
  });

  it('should deselect only rows hidden by a search', () => {
    seedSearchTasks();
    component.getSelectionControl(101).setValue(true);
    component.getSelectionControl(102).setValue(true);

    enterSearch('invoice');

    expect(component.getSelectionControl(101).value).toBe(true);
    expect(component.getSelectionControl(102).value).toBe(false);
  });

  it('should exclude hidden rows from bulk deletion even if a stale selection exists', () => {
    seedSearchTasks();
    enterSearch('invoice');

    component.getSelectionControl(101).setValue(true);
    // Simulate an unexpected stale selection outside the visible table.
    component.getSelectionControl(102).setValue(true);

    const confirmationService = TestBed.inject(ConfirmationService);
    const confirmSpy = vi.spyOn(confirmationService, 'confirm');

    try {
      component.deleteTask(101);
      expect(confirmSpy).toHaveBeenCalledTimes(1);

      const confirmation = confirmSpy.mock.calls[0][0];
      expect(confirmation.accept).toBeTruthy();
      confirmation.accept?.();

      expect(storedTasks.map(task => task.id)).toEqual([102]);
      expect(component.tasks.map(task => task.id)).toEqual([102]);
    } finally {
      confirmSpy.mockRestore();
    }
  });

  it('should disable search during inline editing to preserve unsaved input', () => {
    seedSearchTasks();
    enterSearch('invoice');

    component.startEdit(101);
    component.editForm.controls.title.setValue('Unsaved title');
    fixture.detectChanges();

    expect(searchInput().disabled).toBe(true);
    component.setSearchQuery('application');

    expect(component.searchQuery()).toBe('invoice');
    expect(component.editForm.controls.title.value).toBe('Unsaved title');
    expect(component.editingTaskId).toBe(101);

    component.cancelEdit();
    fixture.detectChanges();
    expect(searchInput().disabled).toBe(false);
  });



  // ============================================================
  // STATUS AND PRIORITY FILTERS
  // ============================================================

  function seedFilterTasks(): void {
    seedSearchTasks();
    storedTasks = [
      storedTasks[0],
      { ...storedTasks[1], status: TaskStatus.Completed },
      { ...storedTasks[0], id: 103, name: 'Archive invoice',
        status: TaskStatus.Completed, priority: TaskPriority.High }
    ];
    component.tasks = [...storedTasks];
    fixture.detectChanges();
  }

  function filterSelect(kind: 'status' | 'priority'): HTMLSelectElement {
    return fixture.nativeElement.querySelector('[data-testid="task-' + kind + '-filter"]');
  }

  function chooseFilter(kind: 'status' | 'priority', value: string): void {
    const select = filterSelect(kind);
    select.value = value;
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }

  it('should display all rows initially and filter by status', () => {
    seedFilterTasks();
    expect(filterSelect('status').value).toBe('');
    expect(filterSelect('priority').value).toBe('');
    expect(rowActionButtons().length).toBe(12);

    chooseFilter('status', TaskStatus.Completed);
    expect(component.visibleTasks().map(task => task.id)).toEqual([102, 103]);
    expect(rowActionButtons().length).toBe(8);
    expect(storedTasks.length).toBe(3);
  });

  it('should filter by priority and combine it with status and search', () => {
    seedFilterTasks();
    chooseFilter('priority', TaskPriority.High);
    expect(component.visibleTasks().map(task => task.id)).toEqual([101, 103]);

    chooseFilter('status', TaskStatus.Completed);
    expect(component.visibleTasks().map(task => task.id)).toEqual([103]);

    enterSearch('prepare');
    expect(component.visibleTasks()).toEqual([]);
    enterSearch('archive');
    expect(component.visibleTasks().map(task => task.id)).toEqual([103]);
  });

  it('should show a no-results message for filters without matches', () => {
    seedFilterTasks();
    registerSearchTranslations();
    chooseFilter('status', TaskStatus.Pending);
    chooseFilter('priority', TaskPriority.Low);
    expect(component.visibleTasks()).toEqual([]);
    expect(fixture.nativeElement.querySelector('[data-testid="task-empty-message"]').textContent)
      .toContain('No matching tasks');
  });

  it('should reset all three filters using the reset button', () => {
    seedFilterTasks();
    enterSearch('invoice');
    chooseFilter('status', TaskStatus.Completed);
    chooseFilter('priority', TaskPriority.High);

    const reset: HTMLButtonElement = fixture.nativeElement.querySelector('[data-testid="reset-task-filters"] button');
    reset.click();
    fixture.detectChanges();

    expect(component.searchQuery()).toBe('');
    expect(component.statusFilter()).toBeNull();
    expect(component.priorityFilter()).toBeNull();
    expect(searchInput().value).toBe('');
    expect(filterSelect('status').value).toBe('');
    expect(filterSelect('priority').value).toBe('');
    expect(component.visibleTasks().length).toBe(3);
  });

  it('should deselect tasks hidden by status or priority filters', () => {
    seedFilterTasks();
    for (const id of [101, 102, 103]) {
      component.getSelectionControl(id).setValue(true);
    }

    chooseFilter('status', TaskStatus.Completed);
    expect(component.getSelectionControl(101).value).toBe(false);
    expect(component.getSelectionControl(102).value).toBe(true);
    chooseFilter('priority', TaskPriority.High);
    expect(component.getSelectionControl(102).value).toBe(false);
    expect(component.getSelectionControl(103).value).toBe(true);
  });

  it('should disable filters and prevent reset while inline editing', () => {
    seedFilterTasks();
    chooseFilter('status', TaskStatus.Pending);
    chooseFilter('priority', TaskPriority.High);
    component.startEdit(101);
    component.editForm.controls.title.setValue('Unsaved changes');
    fixture.detectChanges();

    expect(filterSelect('status').disabled).toBe(true);
    expect(filterSelect('priority').disabled).toBe(true);
    component.setStatusFilter(TaskStatus.Completed);
    component.setPriorityFilter(TaskPriority.Low);
    component.resetFilters();

    expect(component.statusFilter()).toBe(TaskStatus.Pending);
    expect(component.priorityFilter()).toBe(TaskPriority.High);
    expect(component.editForm.controls.title.value).toBe('Unsaved changes');
    component.cancelEdit();
    fixture.detectChanges();
    expect(filterSelect('status').disabled).toBe(false);
    expect(filterSelect('priority').disabled).toBe(false);
  });



  // ============================================================
  // PERSON AND DUE DATE FILTERS
  // ============================================================

  function seedPeopleDueTasks(): void {
    seedFilterTasks();
    const now = new Date();
    const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    storedTasks = [
      { ...storedTasks[0], dueDate: yesterday },
      { ...storedTasks[1], dueDate: now, taskFrom: 'Development' },
      { ...storedTasks[2], assignedTo: undefined, taskFrom: undefined, dueDate: null }
    ];
    component.tasks = [...storedTasks];
    fixture.detectChanges();
  }

  function additionalSelect(kind: 'assigned' | 'requester' | 'due'): HTMLSelectElement {
    return fixture.nativeElement.querySelector('[data-testid="task-' + kind + '-filter"]');
  }

  function chooseAdditional(kind: 'assigned' | 'requester' | 'due', value: string): void {
    const select = additionalSelect(kind);
    select.value = value;
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }

  it('should populate assignee and requester dropdowns dynamically', () => {
    seedPeopleDueTasks();
    expect(Array.from(additionalSelect('assigned').options).map(option => option.value))
      .toEqual(['', 'person:', 'person:Alex', 'person:Benjamin']);
    expect(Array.from(additionalSelect('requester').options).map(option => option.value))
      .toEqual(['', 'person:', 'person:Development', 'person:Maria']);
    chooseAdditional('assigned', 'person:Alex');
    expect(component.visibleTasks().map(task => task.id)).toEqual([101]);
    chooseAdditional('requester', 'person:Development');
    expect(component.visibleTasks()).toEqual([]);
  });

  it('should show unassigned tasks and tasks without requester', () => {
    seedPeopleDueTasks();
    chooseAdditional('assigned', 'person:');
    chooseAdditional('requester', 'person:');
    expect(component.visibleTasks().map(task => task.id)).toEqual([103]);
  });

  it('should filter due dates and combine all filters', () => {
    seedPeopleDueTasks();
    chooseAdditional('due', 'overdue');
    expect(component.visibleTasks().map(task => task.id)).toEqual([101]);
    chooseAdditional('due', 'today');
    expect(component.visibleTasks().map(task => task.id)).toEqual([102]);
    chooseAdditional('assigned', 'person:Benjamin');
    chooseAdditional('requester', 'person:Development');
    chooseFilter('status', TaskStatus.Completed);
    chooseFilter('priority', TaskPriority.Medium);
    enterSearch('application');
    expect(component.visibleTasks().map(task => task.id)).toEqual([102]);
    expect(rowActionButtons().length).toBe(4);
  });

  it('should clear the additional filters with the existing reset button', () => {
    seedPeopleDueTasks();
    chooseAdditional('assigned', 'person:Alex');
    chooseAdditional('requester', 'person:Maria');
    chooseAdditional('due', 'overdue');
    const reset: HTMLButtonElement = fixture.nativeElement.querySelector('[data-testid="reset-task-filters"] button');
    reset.click();
    fixture.detectChanges();
    expect(component.assignedFilter()).toBeNull();
    expect(component.requesterFilter()).toBeNull();
    expect(component.dueFilter()).toBeNull();
    expect(additionalSelect('assigned').value).toBe('');
    expect(additionalSelect('requester').value).toBe('');
    expect(additionalSelect('due').value).toBe('');
    expect(component.visibleTasks().length).toBe(3);
  });

  it('should deselect tasks hidden by additional filters', () => {
    seedPeopleDueTasks();
    component.getSelectionControl(101).setValue(true);
    component.getSelectionControl(102).setValue(true);
    chooseAdditional('assigned', 'person:Alex');
    expect(component.getSelectionControl(101).value).toBe(true);
    expect(component.getSelectionControl(102).value).toBe(false);
  });

  it('should prevent changing additional filters during inline edit', () => {
    seedPeopleDueTasks();
    chooseAdditional('assigned', 'person:Alex');
    component.startEdit(101);
    fixture.detectChanges();
    expect(additionalSelect('assigned').disabled).toBe(true);
    expect(additionalSelect('requester').disabled).toBe(true);
    expect(additionalSelect('due').disabled).toBe(true);
    component.setPersonFilter('assignedTo', 'person:Benjamin');
    component.setPersonFilter('taskFrom', 'person:Development');
    component.setDueFilter('none');
    expect(component.assignedFilter()).toBe('Alex');
    expect(component.requesterFilter()).toBeNull();
    expect(component.dueFilter()).toBeNull();
    component.cancelEdit();
    fixture.detectChanges();
    expect(additionalSelect('due').disabled).toBe(false);
  });



  // ============================================================
  // COLUMN SORTING
  // ============================================================

  function sortButton(field: string): HTMLButtonElement {
    return fixture.nativeElement.querySelector('[data-testid="sort-' + field + '"]');
  }

  function clickSort(field: string): void {
    sortButton(field).click();
    fixture.detectChanges();
  }

  it('should cycle through ascending, descending and original order', () => {
    seedFilterTasks();
    expect(component.visibleTasks().map(task => task.id)).toEqual([101, 102, 103]);
    clickSort('name');
    expect(component.visibleTasks().map(task => task.id)).toEqual([103, 101, 102]);
    expect(sortButton('name').closest('th')?.getAttribute('aria-sort')).toBe('ascending');

    clickSort('name');
    expect(component.visibleTasks().map(task => task.id)).toEqual([102, 101, 103]);
    expect(sortButton('name').closest('th')?.getAttribute('aria-sort')).toBe('descending');

    clickSort('name');
    expect(component.sort()).toBeNull();
    expect(component.visibleTasks().map(task => task.id)).toEqual([101, 102, 103]);
    expect(sortButton('name').closest('th')?.hasAttribute('aria-sort')).toBe(false);
  });

  it('should switch columns and sort only the filtered results', () => {
    seedFilterTasks();
    enterSearch('invoice');
    chooseFilter('priority', TaskPriority.High);
    clickSort('name');
    expect(component.visibleTasks().map(task => task.id)).toEqual([103, 101]);

    clickSort('status');
    expect(component.visibleTasks().map(task => task.id)).toEqual([101, 103]);
    expect(component.sort()).toEqual({ field: 'status', direction: 'asc' });
    expect(sortButton('name').closest('th')?.hasAttribute('aria-sort')).toBe(false);
    expect(component.tasks.map(task => task.id)).toEqual([101, 102, 103]);
    expect(storedTasks.map(task => task.id)).toEqual([101, 102, 103]);
  });

  it('should preserve selected tasks when changing sort order', () => {
    seedFilterTasks();
    component.getSelectionControl(101).setValue(true);
    clickSort('name');
    expect(component.getSelectionControl(101).value).toBe(true);
    expect(component.getSelectionControl(103).value).toBe(false);
  });

  it('should preserve the sort when the search and filters are reset', () => {
    seedFilterTasks();
    enterSearch('invoice');
    clickSort('name');
    component.resetFilters();
    fixture.detectChanges();
    expect(component.visibleTasks().map(task => task.id)).toEqual([103, 101, 102]);
  });

  it('should disable sorting and preserve unsaved input while editing', () => {
    seedFilterTasks();
    clickSort('name');
    component.startEdit(101);
    component.editForm.controls.title.setValue('Unsaved title');
    fixture.detectChanges();

    expect(sortButton('name').disabled).toBe(true);
    component.toggleSort('priority');
    expect(component.sort()).toEqual({ field: 'name', direction: 'asc' });
    expect(component.editForm.controls.title.value).toBe('Unsaved title');
    component.cancelEdit();
    fixture.detectChanges();
    expect(sortButton('name').disabled).toBe(false);
  });

  // ============================================================
  // TASK DASHBOARD
  // ============================================================

  function dashboardButton(kind: string): HTMLButtonElement {
    return fixture.nativeElement.querySelector('[data-testid="dashboard-' + kind + '"]');
  }

  function clickDashboard(kind: string): void {
    dashboardButton(kind).click();
    fixture.detectChanges();
  }

  it('should show dashboard totals for the full list even when filtered', () => {
    seedFilterTasks();
    expect(dashboardButton('all').textContent).toContain('3');
    expect(dashboardButton('completed').textContent).toContain('2');
    chooseFilter('status', TaskStatus.Completed);
    expect(dashboardButton('all').textContent).toContain('3');
    expect(dashboardButton('completed').getAttribute('aria-pressed')).toBe('true');
  });

  it('should replace existing filters with the selected dashboard status and preserve sorting', () => {
    seedFilterTasks();
    enterSearch('invoice');
    chooseFilter('priority', TaskPriority.High);
    clickSort('name');
    clickDashboard('completed');
    expect(component.searchQuery()).toBe('');
    expect(component.priorityFilter()).toBeNull();
    expect(component.statusFilter()).toBe(TaskStatus.Completed);
    expect(component.visibleTasks().map(task => task.id)).toEqual([103, 102]);
    expect(component.sort()?.field).toBe('name');
    clickDashboard('all');
    expect(component.hasActiveFilters()).toBe(false);
    expect(component.visibleTasks().length).toBe(3);
  });

  it('should use the existing overdue and due-today filters', () => {
    seedPeopleDueTasks();
    expect(dashboardButton('overdue').textContent).toContain('1');
    expect(dashboardButton('today').textContent).toContain('1');
    clickDashboard('overdue');
    expect(component.visibleTasks().map(task => task.id)).toEqual([101]);
    clickDashboard('today');
    expect(component.visibleTasks().map(task => task.id)).toEqual([102]);
  });

  it('should update counts after creating a task', () => {
    expect(dashboardButton('all').textContent).toContain('0');
    component.openCreateTaskDialog();
    component.taskForm.patchValue({ title: 'Dashboard task', email: 'test@example.com' });
    component.addTask();
    fixture.detectChanges();
    expect(dashboardButton('all').textContent).toContain('1');
    expect(dashboardButton('pending').textContent).toContain('1');
  });

  it('should disable dashboard shortcuts during inline editing', () => {
    seedFilterTasks();
    component.startEdit(101);
    component.editForm.controls.title.setValue('Unsaved dashboard test');
    fixture.detectChanges();
    expect(dashboardButton('completed').disabled).toBe(true);
    component.applyDashboardFilter('completed');
    expect(component.statusFilter()).toBeNull();
    expect(component.editForm.controls.title.value).toBe('Unsaved dashboard test');
    component.cancelEdit();
    fixture.detectChanges();
    expect(dashboardButton('completed').disabled).toBe(false);
  });

  it('should collapse and expand the dashboard without changing filters', () => {
    seedFilterTasks();
    clickDashboard('completed');
    clickDashboard('toggle');
    expect(dashboardButton('toggle').getAttribute('aria-expanded')).toBe('false');
    expect(fixture.nativeElement.querySelector('#task-dashboard-content').hidden).toBe(true);
    expect(component.statusFilter()).toBe(TaskStatus.Completed);
    clickDashboard('toggle');
    expect(fixture.nativeElement.querySelector('#task-dashboard-content').hidden).toBe(false);
  });

  it('should use the selected language for dashboard labels and the progress percentage', async () => {
    seedFilterTasks();
    const translate = TestBed.inject(TranslateService);
    const language = TestBed.inject(LanguageService);
    const previousLanguage = language.language();
    translate.setTranslation('en', { DASHBOARD: { TOTAL: 'Total tasks' } }, true);
    translate.setTranslation('fr', { DASHBOARD: { TOTAL: 'Total des tâches' } }, true);
    try {
      language.setLanguage('en');
      await fixture.whenStable();
      fixture.detectChanges();
      expect(dashboardButton('all').textContent).toContain('Total tasks');
      const completion = fixture.nativeElement.querySelector('[data-testid="dashboard-completion"]');
      expect(completion.textContent).toContain('66.7');
      language.setLanguage('fr');
      await fixture.whenStable();
      fixture.detectChanges();
      expect(dashboardButton('all').textContent).toContain('Total des tâches');
      expect(completion.textContent).toContain('66,7');
    } finally {
      language.setLanguage(previousLanguage);
    }
  });

  it('should retain only selected rows that match a dashboard shortcut', () => {
    seedFilterTasks();
    component.getSelectionControl(101).setValue(true);
    component.getSelectionControl(102).setValue(true);
    clickDashboard('completed');
    expect(component.getSelectionControl(101).value).toBe(false);
    expect(component.getSelectionControl(102).value).toBe(true);
  });

  it('should update the dashboard after a task is removed from the list', () => {
    seedFilterTasks();
    component.tasks = component.tasks.filter(task => task.id !== 103);
    fixture.detectChanges();
    expect(dashboardButton('all').textContent).toContain('2');
    expect(dashboardButton('completed').textContent).toContain('1');
  });

  // ============================================================
  // JSON TASK EXPORT
  // ============================================================

  function jsonExportButton(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('[data-testid="export-json"] button');
  }

  it('should export the complete task collection despite active filters', () => {
    seedFilterTasks();
    chooseFilter('status', TaskStatus.Completed);
    expect(component.visibleTasks().length).toBe(2);

    const save = vi.spyOn(TestBed.inject(TaskFileDownload), 'save').mockImplementation(() => {});
    jsonExportButton().click();

    expect(save).toHaveBeenCalledTimes(1);
    const [content, filename, mimeType] = save.mock.calls[0];
    const backup = JSON.parse(content);
    expect(backup.tasks.map((task: TaskInterface) => task.id)).toEqual([101, 102, 103]);
    expect(filename).toMatch(/^todoapp-backup-.*\.json$/);
    expect(mimeType).toBe('application/json;charset=utf-8');
    expect(component.visibleTasks().length).toBe(2);
    expect(storedTasks.length).toBe(3);
  });

  it('should allow exporting an empty task list', () => {
    const save = vi.spyOn(TestBed.inject(TaskFileDownload), 'save').mockImplementation(() => {});
    jsonExportButton().click();
    expect(save).toHaveBeenCalledTimes(1);
    expect(JSON.parse(save.mock.calls[0][0]).tasks).toEqual([]);
  });

  it('should disable JSON export while editing or creating a task', () => {
    seedFilterTasks();
    const save = vi.spyOn(TestBed.inject(TaskFileDownload), 'save').mockImplementation(() => {});
    component.startEdit(101);
    fixture.detectChanges();
    expect(jsonExportButton().disabled).toBe(true);
    jsonExportButton().click();
    expect(save).not.toHaveBeenCalled();
    component.cancelEdit();
    fixture.detectChanges();
    expect(jsonExportButton().disabled).toBe(false);
    component.openCreateTaskDialog();
    fixture.detectChanges();
    expect(jsonExportButton().disabled).toBe(true);
    component.closeCreateTaskDialog();
    fixture.detectChanges();
    expect(jsonExportButton().disabled).toBe(false);
  });

  it('should report download errors without changing stored tasks', () => {
    seedFilterTasks();
    const save = vi.spyOn(TestBed.inject(TaskFileDownload), 'save').mockImplementation(() => {
      throw new Error('Download unavailable');
    });
    const addMessage = vi.spyOn(TestBed.inject(MessageService), 'add');
    jsonExportButton().click();
    expect(save).toHaveBeenCalledTimes(1);
    expect(addMessage).toHaveBeenCalledWith(expect.objectContaining({ severity: 'error' }));
    expect(storedTasks.length).toBe(3);
  });

  // ============================================================
  // JSON TASK IMPORT
  // ============================================================

  function transfer(): TaskTransfer {
    return fixture.debugElement.query(By.directive(TaskTransfer)).componentInstance;
  }

  function backupFile(content: string): File {
    return { size: content.length, text: async () => content } as File;
  }

  it('should preview imports without changing tasks and merge only after confirmation', async () => {
    seedFilterTasks();
    const imported = [
      { ...storedTasks[0], name: 'Same ID - preserve original' },
      { ...storedTasks[0], id: 200, name: 'Imported task' }
    ];
    await transfer().readJsonFile(backupFile(serializeTaskBackup(imported)));
    fixture.detectChanges();
    expect(transfer().newCount()).toBe(1);
    expect(transfer().duplicateCount()).toBe(1);
    expect(storedTasks.length).toBe(3);
    transfer().confirmImport();
    fixture.detectChanges();
    expect(storedTasks.length).toBe(4);
    expect(component.tasks.find(task => task.id === 200)?.name).toBe('Imported task');
    expect(component.tasks[0].name).not.toBe('Same ID - preserve original');
    expect(dashboardButton('all').textContent).toContain('4');
    expect(transfer().preview()).toBeNull();
  });

  it('should cancel a preview without changing saved tasks', async () => {
    seedFilterTasks();
    await transfer().readJsonFile(backupFile(serializeTaskBackup([{ ...storedTasks[0], id: 200 }])));
    transfer().closePreview();
    transfer().confirmImport();
    expect(storedTasks.length).toBe(3);
    expect(transfer().preview()).toBeNull();
  });

  it('should reject invalid JSON without opening a preview or changing tasks', async () => {
    seedFilterTasks();
    const message = vi.spyOn(TestBed.inject(MessageService), 'add');
    await transfer().readJsonFile(backupFile('invalid JSON'));
    expect(transfer().preview()).toBeNull();
    expect(storedTasks.length).toBe(3);
    expect(message).toHaveBeenCalledWith(expect.objectContaining({ severity: 'error' }));
  });

  it('should block import while editing and creating tasks', async () => {
    seedFilterTasks();
    component.startEdit(101);
    fixture.detectChanges();
    const file = backupFile(serializeTaskBackup([{ ...storedTasks[0], id: 200 }]));
    await transfer().readJsonFile(file);
    component.importTasks([{ ...storedTasks[0], id: 200 }]);
    expect(transfer().preview()).toBeNull();
    expect(storedTasks.length).toBe(3);
    component.cancelEdit();
    component.openCreateTaskDialog();
    fixture.detectChanges();
    component.importTasks([{ ...storedTasks[0], id: 200 }]);
    expect(storedTasks.length).toBe(3);
    component.closeCreateTaskDialog();
  });

  it('should not import again when all backup IDs already exist', async () => {
    seedFilterTasks();
    await transfer().readJsonFile(backupFile(serializeTaskBackup(storedTasks)));
    expect(transfer().newCount()).toBe(0);
    transfer().confirmImport();
    expect(storedTasks.length).toBe(3);
    transfer().closePreview();
  });

  it('should require a separate confirmation before replacing any tasks', async () => {
    seedFilterTasks();
    await transfer().readJsonFile(backupFile(serializeTaskBackup([{ ...storedTasks[0], id: 200 }])));
    transfer().confirmReplacement();
    expect(storedTasks.length).toBe(3);
    transfer().requestReplacement();
    expect(transfer().replacementPending()).toBe(true);
    expect(storedTasks.length).toBe(3);
    transfer().confirmImport();
    expect(storedTasks.length).toBe(3);
    transfer().confirmReplacement();
    fixture.detectChanges();
    expect(storedTasks.map(task => task.id)).toEqual([200]);
    expect(dashboardButton('all').textContent).toContain('1');
    expect(transfer().preview()).toBeNull();
    expect(transfer().replacementPending()).toBe(false);
  });

  it('should allow cancelling the replacement confirmation and returning to merge preview', async () => {
    seedFilterTasks();
    await transfer().readJsonFile(backupFile(serializeTaskBackup([{ ...storedTasks[0], id: 200 }])));
    transfer().requestReplacement();
    transfer().cancelReplacement();
    transfer().confirmReplacement();
    expect(storedTasks.length).toBe(3);
    expect(transfer().preview()).not.toBeNull();
    expect(transfer().replacementPending()).toBe(false);
    transfer().confirmImport();
    expect(storedTasks.length).toBe(4);
  });

  it('should clear old row selections and filters after restoring a backup', async () => {
    seedFilterTasks();
    chooseFilter('status', TaskStatus.Completed);
    component.getSelectionControl(102).setValue(true);
    const restored = { ...storedTasks[1], name: 'Restored', status: TaskStatus.Pending };
    await transfer().readJsonFile(backupFile(serializeTaskBackup([restored])));
    transfer().requestReplacement();
    transfer().confirmReplacement();
    fixture.detectChanges();
    expect(component.visibleTasks().map(task => task.id)).toEqual([102]);
    expect(component.getSelectionControl(102).value).toBe(false);
    expect(component.tasks[0].name).toBe('Restored');
  });

  it('should require explicit confirmation to restore an empty backup', async () => {
    seedFilterTasks();
    await transfer().readJsonFile(backupFile(serializeTaskBackup([])));
    transfer().confirmImport();
    expect(storedTasks.length).toBe(3);
    transfer().requestReplacement();
    expect(storedTasks.length).toBe(3);
    transfer().confirmReplacement();
    fixture.detectChanges();
    expect(storedTasks.length).toBe(0);
    expect(dashboardButton('all').textContent).toContain('0');
  });

  it('should block replacement while editing or creating a task', async () => {
    seedFilterTasks();
    await transfer().readJsonFile(backupFile(serializeTaskBackup([])));
    transfer().requestReplacement();
    component.startEdit(101);
    fixture.detectChanges();
    transfer().confirmReplacement();
    component.replaceTasks([]);
    expect(storedTasks.length).toBe(3);
    component.cancelEdit();
    component.openCreateTaskDialog();
    fixture.detectChanges();
    transfer().confirmReplacement();
    component.replaceTasks([]);
    expect(storedTasks.length).toBe(3);
    component.closeCreateTaskDialog();
    transfer().closePreview();
  });

  it('should preserve the displayed collection when restoring the backup fails', async () => {
    seedFilterTasks();
    const replace = vi.spyOn(TestBed.inject(TaskService), 'replaceImportedTasks').mockImplementation(() => {
      throw new Error('Storage full');
    });
    const message = vi.spyOn(TestBed.inject(MessageService), 'add');
    try {
      await transfer().readJsonFile(backupFile(serializeTaskBackup([])));
      transfer().requestReplacement();
      transfer().confirmReplacement();
      fixture.detectChanges();
      expect(storedTasks.length).toBe(3);
      expect(component.tasks.length).toBe(3);
      expect(message).toHaveBeenCalledWith(expect.objectContaining({ severity: 'error' }));
    } finally { replace.mockRestore(); }
  });

  // ============================================================
  // CSV TASK EXPORT
  // ============================================================

  function csvExportButton(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('[data-testid="export-csv"] button');
  }

  it('should export all tasks as CSV even when filters are active', () => {
    seedFilterTasks();
    chooseFilter('status', TaskStatus.Completed);
    expect(component.visibleTasks().length).toBe(2);

    const save = vi.spyOn(TestBed.inject(TaskFileDownload), 'save').mockImplementation(() => {});
    csvExportButton().click();

    expect(save).toHaveBeenCalledTimes(1);
    const [content, filename, mimeType] = save.mock.calls[0];
    expect(content.startsWith('\uFEFF')).toBe(true);
    expect(content).toContain('"101";');
    expect(content).toContain('"102";');
    expect(content).toContain('"103";');
    expect(filename).toMatch(/^todoapp-tasks-.*\.csv$/);
    expect(mimeType).toBe('text/csv;charset=utf-8');
    expect(component.visibleTasks().length).toBe(2);
    expect(storedTasks.length).toBe(3);
  });

  it('should export only the header when no tasks exist', () => {
    const save = vi.spyOn(TestBed.inject(TaskFileDownload), 'save').mockImplementation(() => {});
    csvExportButton().click();
    expect(save).toHaveBeenCalledTimes(1);
    expect(save.mock.calls[0][0].split('\r\n').filter(Boolean).length).toBe(1);
  });

  it('should disable CSV export during editing or creation', () => {
    seedFilterTasks();
    const save = vi.spyOn(TestBed.inject(TaskFileDownload), 'save').mockImplementation(() => {});
    component.startEdit(101);
    fixture.detectChanges();
    expect(csvExportButton().disabled).toBe(true);
    transfer().exportCsv();
    expect(save).not.toHaveBeenCalled();
    component.cancelEdit();
    component.openCreateTaskDialog();
    fixture.detectChanges();
    expect(csvExportButton().disabled).toBe(true);
    transfer().exportCsv();
    expect(save).not.toHaveBeenCalled();
    component.closeCreateTaskDialog();
    fixture.detectChanges();
    expect(csvExportButton().disabled).toBe(false);
  });

  it('should report CSV download errors without changing tasks', () => {
    seedFilterTasks();
    const save = vi.spyOn(TestBed.inject(TaskFileDownload), 'save').mockImplementation(() => {
      throw new Error('Download unavailable');
    });
    const message = vi.spyOn(TestBed.inject(MessageService), 'add');
    csvExportButton().click();
    expect(save).toHaveBeenCalledTimes(1);
    expect(message).toHaveBeenCalledWith(expect.objectContaining({ severity: 'error' }));
    expect(storedTasks.length).toBe(3);
  });

  it('should export column labels and task status in the selected language', async () => {
    seedFilterTasks();
    const translate = TestBed.inject(TranslateService);
    const language = TestBed.inject(LanguageService);
    const previous = language.language();
    translate.setTranslation('fr', {
      OVERVIEW: { TITLE: 'Titre de la tâche' },
      PRIORITY: { high: 'Élevée' },
      STATUS: { completed: 'Terminée' }
    }, true);
    const save = vi.spyOn(TestBed.inject(TaskFileDownload), 'save').mockImplementation(() => {});
    try {
      language.setLanguage('fr');
      await fixture.whenStable();
      fixture.detectChanges();
      csvExportButton().click();
      const content = save.mock.calls[0][0];
      expect(content).toContain('"Titre de la tâche"');
      expect(content).toContain('"Élevée"');
      expect(content).toContain('"Terminée"');
    } finally {
      language.setLanguage(previous);
      await fixture.whenStable();
    }
  });

  // ============================================================
  // CSV TASK IMPORT
  // ============================================================

  const csvHeader = 'Task ID;Task title;Description;E-Mail;Priority;Assigned to;Task from;Creation date;Due date;Status';
  function importCsvFile(rows: string[]): File {
    return backupFile([csvHeader, ...rows].join('\r\n'));
  }

  it('should preview and merge CSV tasks without replacing existing IDs', async () => {
    seedFilterTasks();
    await transfer().readCsvFile(importCsvFile([
      '101;Conflict;Existing;test@example.com;High;;;2026-12-17;;Pending',
      '200;CSV task;Imported;test@example.com;Medium;;;2026-12-18;;Pending'
    ]));
    fixture.detectChanges();
    expect(transfer().previewFormat()).toBe('csv');
    expect(transfer().newCount()).toBe(1);
    expect(transfer().duplicateCount()).toBe(1);
    expect(storedTasks.length).toBe(3);
    const original = storedTasks[0].name;

    transfer().requestReplacement();
    expect(transfer().replacementPending()).toBe(false);
    transfer().confirmReplacement();
    expect(storedTasks.length).toBe(3);

    transfer().confirmImport();
    fixture.detectChanges();
    expect(storedTasks.length).toBe(4);
    expect(storedTasks.find(task => task.id === 101)?.name).toBe(original);
    expect(storedTasks.find(task => task.id === 200)?.name).toBe('CSV task');
    expect(dashboardButton('all').textContent).toContain('4');
    expect(transfer().previewFormat()).toBeNull();
  });

  it('should cancel a CSV import without changing stored tasks', async () => {
    seedFilterTasks();
    await transfer().readCsvFile(importCsvFile([
      '200;CSV task;Imported;test@example.com;Medium;;;2026-12-18;;Pending'
    ]));
    transfer().closePreview();
    transfer().confirmImport();
    expect(storedTasks.length).toBe(3);
    expect(transfer().preview()).toBeNull();
  });

  it('should reject invalid CSV without changing tasks or opening a preview', async () => {
    seedFilterTasks();
    const message = vi.spyOn(TestBed.inject(MessageService), 'add');
    await transfer().readCsvFile(importCsvFile([
      '200;Valid;Imported;test@example.com;High;;;2026-12-18;;Pending',
      '201;Invalid;Imported;invalid;High;;;2026-12-18;;Pending'
    ]));
    expect(transfer().preview()).toBeNull();
    expect(storedTasks.length).toBe(3);
    expect(message).toHaveBeenCalledWith(expect.objectContaining({ severity: 'error' }));
  });

  it('should block CSV import during editing and task creation', async () => {
    seedFilterTasks();
    const file = importCsvFile(['200;CSV task;Imported;test@example.com;High;;;2026-12-18;;Pending']);
    const button = () => fixture.nativeElement.querySelector('[data-testid="import-csv"] button') as HTMLButtonElement;
    component.startEdit(101);
    fixture.detectChanges();
    expect(button().disabled).toBe(true);
    await transfer().readCsvFile(file);
    expect(transfer().preview()).toBeNull();
    component.cancelEdit();
    component.openCreateTaskDialog();
    fixture.detectChanges();
    expect(button().disabled).toBe(true);
    await transfer().readCsvFile(file);
    expect(transfer().preview()).toBeNull();
    component.closeCreateTaskDialog();
    fixture.detectChanges();
    expect(button().disabled).toBe(false);
    expect(storedTasks.length).toBe(3);
  });

  it('should prevent confirming a header-only CSV file', async () => {
    seedFilterTasks();
    await transfer().readCsvFile(importCsvFile([]));
    expect(transfer().newCount()).toBe(0);
    transfer().confirmImport();
    expect(storedTasks.length).toBe(3);
    transfer().closePreview();
  });

});
