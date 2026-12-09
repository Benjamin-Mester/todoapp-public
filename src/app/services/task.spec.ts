import { TestBed } from '@angular/core/testing';

import { TaskService } from './task';

import {
  TaskInterface,
  TaskStatus,
  TaskPriority
} from '../task.model';


describe('TaskService', () => {

  let service: TaskService;


  // ============================================================
  // TEST DATA
  // ============================================================

  function createTestTask(id: number = 1): TaskInterface {

    return {

      id: id,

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

  }


  // ============================================================
  // TEST SETUP
  // ============================================================

  beforeEach(() => {

    localStorage.removeItem('tasks');

    TestBed.configureTestingModule({});

    service = TestBed.inject(TaskService);

  });


  afterEach(() => {

    localStorage.removeItem('tasks');

  });


  // ============================================================
  // SERVICE INITIALIZATION
  // ============================================================

  it('should be created', () => {

    expect(service).toBeTruthy();

  });


  it('should start with an empty task list', () => {

    expect(service.getTasks()).toEqual([]);

  });


  // ============================================================
  // ADD TASK
  // ============================================================

  it('should add a new task', () => {

    const task = createTestTask();

    service.addTask(task);

    expect(service.getTasks().length).toBe(1);

    expect(service.getTasks()[0]).toEqual(task);

  });


  it('should add multiple tasks', () => {

    service.addTask(createTestTask(1));

    service.addTask(createTestTask(2));

    service.addTask(createTestTask(3));

    expect(service.getTasks().length).toBe(3);

  });


  // ============================================================
  // GET TASK BY ID
  // ============================================================

  it('should find a task by its ID', () => {

    const task = createTestTask(123);

    service.addTask(task);

    expect(service.getTaskById(123)).toEqual(task);

  });


  it('should return undefined for an unknown task ID', () => {

    expect(service.getTaskById(999)).toBeUndefined();

  });


  // ============================================================
  // UPDATE TASK
  // ============================================================

  it('should update an existing task', () => {

    const task = createTestTask();

    service.addTask(task);

    const updatedTask: TaskInterface = {

      ...task,

      name: 'Updated Task',

      priority: TaskPriority.High,

      status: TaskStatus.InProgress

    };

    service.updateTask(updatedTask);

    expect(service.getTaskById(task.id))
      .toEqual(updatedTask);

  });


  it('should preserve other tasks when updating a task', () => {

    const task1 = createTestTask(1);

    const task2 = createTestTask(2);

    service.addTask(task1);

    service.addTask(task2);

    service.updateTask({

      ...task1,

      name: 'Updated Task'

    });

    expect(service.getTaskById(2)).toEqual(task2);

    expect(service.getTasks().length).toBe(2);

  });


  // ============================================================
  // DELETE TASK
  // ============================================================

  it('should delete a single task', () => {

    service.addTask(createTestTask(1));

    service.addTask(createTestTask(2));

    service.deleteTask(1);

    expect(service.getTaskById(1)).toBeUndefined();

    expect(service.getTasks().length).toBe(1);

  });


  it('should delete multiple tasks', () => {

    service.addTask(createTestTask(1));

    service.addTask(createTestTask(2));

    service.addTask(createTestTask(3));

    service.deleteTasks([1, 3]);

    expect(service.getTasks().length).toBe(1);

    expect(service.getTaskById(2)).toBeDefined();

    expect(service.getTaskById(1)).toBeUndefined();

    expect(service.getTaskById(3)).toBeUndefined();

  });


  // ============================================================
  // COMPLETE / REOPEN
  // ============================================================

  it('should complete a pending task', () => {

    service.addTask(createTestTask(1));

    service.toggleTaskStatus(1);

    expect(service.getTaskById(1)?.status)
      .toBe(TaskStatus.Completed);

  });


  it('should complete an in-progress task', () => {

    service.addTask({

      ...createTestTask(1),

      status: TaskStatus.InProgress

    });

    service.toggleTaskStatus(1);

    expect(service.getTaskById(1)?.status)
      .toBe(TaskStatus.Completed);

  });


  it('should reopen a completed task', () => {

    service.addTask({

      ...createTestTask(1),

      status: TaskStatus.Completed

    });

    service.toggleTaskStatus(1);

    expect(service.getTaskById(1)?.status)
      .toBe(TaskStatus.Pending);

  });


  // ============================================================
  // LOCAL STORAGE
  // ============================================================

  it('should save tasks to LocalStorage', () => {

    service.addTask(createTestTask(1));

    const storedTasks = JSON.parse(

      localStorage.getItem('tasks') ?? '[]'

    );

    expect(storedTasks.length).toBe(1);

    expect(storedTasks[0].id).toBe(1);

    expect(storedTasks[0].name).toBe('Test Task');

  });


  it('should restore tasks from LocalStorage', () => {

    const task = createTestTask(1);

    service.addTask(task);

    const restoredService = new TaskService();

    expect(restoredService.getTasks().length).toBe(1);

    expect(restoredService.getTaskById(1)).toEqual(task);

  });


  it('should restore stored dates as Date objects', () => {

    service.addTask(createTestTask(1));

    const restoredService = new TaskService();

    const task = restoredService.getTaskById(1);

    expect(task?.creationDate instanceof Date).toBe(true);

    expect(task?.dueDate instanceof Date).toBe(true);

  });


  // ============================================================
  // LEGACY DATA MIGRATION
  // ============================================================

  it('should migrate legacy user objects to strings', () => {

    const legacyTask = {

      ...createTestTask(1),

      assignedTo: {
        name: 'Benjamin'
      },

      taskFrom: {
        name: 'Development'
      }

    };

    localStorage.setItem(

      'tasks',

      JSON.stringify([legacyTask])

    );

    const restoredService = new TaskService();

    const task = restoredService.getTaskById(1);

    expect(task?.assignedTo).toBe('Benjamin');

    expect(task?.taskFrom).toBe('Development');

  });

});
