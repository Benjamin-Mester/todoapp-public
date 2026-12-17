import { Injectable } from '@angular/core';

import {
  TaskInterface,
  TaskStatus
} from '../task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  // ============================================================
  // LOCAL STORAGE KEY
  // ============================================================

  private readonly storageKey = 'tasks';

  // ============================================================
  // INTERNAL TASK LIST
  // ============================================================

  private tasks: TaskInterface[] = [];

  // ============================================================
  // CONSTRUCTOR
  // ============================================================

  constructor() {
    this.loadTasks();
  }

  // ============================================================
  // GET TASKS
  // ============================================================

  getTasks(): TaskInterface[] {
    return [...this.tasks];
  }

  // ============================================================
// GET TASK BY ID
// ============================================================

 getTaskById(id: number): TaskInterface | undefined {

  return this.tasks.find(task => task.id === id);

 }

  // ============================================================
  // ADD TASK
  // ============================================================

  addTask(task: TaskInterface): void {

    this.tasks = [
      ...this.tasks,
      task
    ];

    this.saveTasks();
  }

  /**
   * Add only IDs that are not already stored. Persist once before changing
   * the in-memory list, so a failed storage write cannot partially import.
   */
  mergeImportedTasks(imported: readonly TaskInterface[]): number {
    const ids = new Set(this.tasks.map(task => task.id));
    const additions: TaskInterface[] = [];
    for (const task of imported) {
      if (ids.has(task.id)) continue;
      ids.add(task.id);
      additions.push({
        ...task,
        creationDate: new Date(task.creationDate.getTime()),
        dueDate: task.dueDate === null ? null : new Date(task.dueDate.getTime())
      });
    }
    if (!additions.length) return 0;
    const next = [...this.tasks, ...additions];
    localStorage.setItem(this.storageKey, JSON.stringify(next));
    this.tasks = next;
    return additions.length;
  }

  /** Replace the complete collection with validated backup data.
   * Persist before changing memory; a failed write preserves existing tasks.
   */
  replaceImportedTasks(imported: readonly TaskInterface[]): number {
    const ids = new Set<number>();
    const next = imported.map(task => {
      if (ids.has(task.id)) throw new Error('Duplicate task ID');
      ids.add(task.id);
      return {
        ...task,
        creationDate: new Date(task.creationDate.getTime()),
        dueDate: task.dueDate === null ? null : new Date(task.dueDate.getTime())
      };
    });
    localStorage.setItem(this.storageKey, JSON.stringify(next));
    this.tasks = next;
    return next.length;
  }

  // ============================================================
  // UPDATE TASK
  // ============================================================

  updateTask(updatedTask: TaskInterface): void {

    this.tasks = this.tasks.map(task =>
      task.id === updatedTask.id
        ? updatedTask
        : task
    );

    this.saveTasks();
  }

  // ============================================================
  // DELETE ONE TASK
  // ============================================================

  deleteTask(id: number): void {

    this.tasks = this.tasks.filter(
      task => task.id !== id
    );

    this.saveTasks();
  }

  // ============================================================
  // DELETE MULTIPLE TASKS
  // ============================================================

  deleteTasks(ids: number[]): void {

    const idSet = new Set(ids);

    this.tasks = this.tasks.filter(
      task => !idSet.has(task.id)
    );

    this.saveTasks();
  }

  // ============================================================
  // TOGGLE COMPLETED / PENDING
  // ============================================================

  toggleTaskStatus(id: number): void {

    this.tasks = this.tasks.map(task => {

      if (task.id !== id) {
        return task;
      }

      const newStatus =
        task.status === TaskStatus.Completed
          ? TaskStatus.Pending
          : TaskStatus.Completed;

      return {
        ...task,
        status: newStatus
      };
    });

    this.saveTasks();
  }

  // ============================================================
  // SAVE TO LOCAL STORAGE
  // ============================================================

  private saveTasks(): void {

    const tasksAsJson =
      JSON.stringify(this.tasks);

    localStorage.setItem(
      this.storageKey,
      tasksAsJson
    );
  }

// ============================================================
// LOAD FROM LOCAL STORAGE
// ============================================================

private loadTasks(): void {

  const storedTasks =
    localStorage.getItem(this.storageKey);

  if (!storedTasks) {
    return;
  }


  const parsedTasks: (
    Omit<TaskInterface, 'assignedTo' | 'taskFrom'> & {

      assignedTo?:
        string | { name: string } | null;

      taskFrom?:
        string | { name: string } | null;

    }
  )[] = JSON.parse(storedTasks);


  this.tasks = parsedTasks.map(task => {

    const {
      assignedTo,
      taskFrom,
      ...remainingTask
    } = task;


    const assignedToText =
      typeof assignedTo === 'string'
        ? assignedTo.trim()
        : assignedTo?.name?.trim() ?? '';


    const taskFromText =
      typeof taskFrom === 'string'
        ? taskFrom.trim()
        : taskFrom?.name?.trim() ?? '';


    return {

      ...remainingTask,

      creationDate:
        new Date(task.creationDate),

      dueDate:
        task.dueDate
          ? new Date(task.dueDate)
          : null,

      ...(assignedToText && {
        assignedTo: assignedToText
      }),

      ...(taskFromText && {
        taskFrom: taskFromText
      })

    };

  });

}

}
