import { sortTasks, type TaskSortField } from './task-sort';
import { TaskPriority, TaskStatus, type TaskInterface } from '../task.model';

describe('sortTasks', () => {
  const base: TaskInterface = {
    id: 1, name: 'Task 10', description: 'Zulu', email: 'z@example.com',
    creationDate: new Date(2026, 11, 17), dueDate: new Date(2026, 11, 20),
    priority: TaskPriority.High, status: TaskStatus.Completed,
    assignedTo: 'Zulu', taskFrom: 'Zulu'
  };
  const tasks: TaskInterface[] = [
    base,
    { ...base, id: 2, name: 'Task 2', description: 'Alpha', email: 'a@example.com',
      priority: TaskPriority.Low, status: TaskStatus.Pending,
      assignedTo: 'Alex', taskFrom: 'Alex', dueDate: new Date(2026, 11, 18) },
    { ...base, id: 3, name: 'Task 1', description: '', email: 'm@example.com',
      priority: TaskPriority.Medium, status: TaskStatus.InProgress,
      assignedTo: undefined, taskFrom: undefined, dueDate: null }
  ];
  const ids = (field: TaskSortField, direction: 'asc' | 'desc') =>
    sortTasks(tasks, { field, direction }).map(task => task.id);

  it('should preserve original order when no sort is selected', () => {
    expect(sortTasks(tasks, null)).toEqual(tasks);
    expect(sortTasks(tasks, null)).not.toBe(tasks);
  });

  it('should sort text naturally and alphabetically in either direction', () => {
    expect(ids('name', 'asc')).toEqual([3, 2, 1]);
    expect(ids('name', 'desc')).toEqual([1, 2, 3]);
    expect(ids('email', 'asc')).toEqual([2, 3, 1]);
    expect(ids('description', 'desc')).toEqual([1, 2, 3]);
  });

  it('should sort priority by semantic rank', () => {
    expect(ids('priority', 'asc')).toEqual([2, 3, 1]);
    expect(ids('priority', 'desc')).toEqual([1, 3, 2]);
  });

  it('should sort status by workflow order', () => {
    expect(ids('status', 'asc')).toEqual([2, 3, 1]);
    expect(ids('status', 'desc')).toEqual([1, 3, 2]);
  });

  it('should sort dates chronologically and leave undated tasks last', () => {
    expect(ids('dueDate', 'asc')).toEqual([2, 1, 3]);
    expect(ids('dueDate', 'desc')).toEqual([1, 2, 3]);
  });

  it('should keep missing people last in either direction', () => {
    for (const field of ['assignedTo', 'taskFrom'] as const) {
      expect(ids(field, 'asc')).toEqual([2, 1, 3]);
      expect(ids(field, 'desc')).toEqual([1, 2, 3]);
    }
  });

  it('should compare case and accents using the selected language', () => {
    const accented = [{ ...base, name: 'École' }, { ...base, id: 2, name: 'ecole' }];
    expect(sortTasks(accented, { field: 'name', direction: 'asc' }, 'fr')).toEqual(accented);
    expect(sortTasks(accented, { field: 'name', direction: 'desc' }, 'fr')).toEqual(accented);
  });

  it('should preserve source array, tasks and stable order of ties', () => {
    const source = Object.freeze([...tasks]);
    const snapshot = JSON.stringify(source);
    expect(sortTasks(source, { field: 'priority', direction: 'asc' })[0]).toBe(source[1]);
    expect(JSON.stringify(source)).toBe(snapshot);
    const ties = [{ ...base, id: 8 }, { ...base, id: 4 }];
    expect(sortTasks(ties, { field: 'priority', direction: 'desc' })).toEqual(ties);
  });
});
