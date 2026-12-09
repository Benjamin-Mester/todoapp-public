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

import { provideTranslateService } from '@ngx-translate/core';

import { TaskManagerComponent } from './task-manager';
import { TaskService } from '../services/task';
import { TaskInterface, TaskPriority, TaskStatus } from '../task.model';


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

});
