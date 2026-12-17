import { searchTasks, filterTasks, personOptions } from './task-filter';
import { TaskInterface, TaskPriority, TaskStatus } from '../task.model';

describe('searchTasks', () => {
  const base: TaskInterface = {
    id: 1,
    name: 'Préparer le rapport',
    description: 'Check the final invoice',
    email: 'alex@example.com',
    assignedTo: 'Alex',
    taskFrom: 'María',
    creationDate: new Date(2026, 11, 17),
    dueDate: null,
    status: TaskStatus.Pending,
    priority: TaskPriority.Medium
  };

  const another: TaskInterface = {
    ...base,
    id: 2,
    name: 'Revisión técnica',
    description: 'Inspect the application',
    email: 'dev@example.com',
    assignedTo: undefined,
    taskFrom: undefined
  };

  const tasks = [base, another];

  it('should return all tasks for empty or whitespace-only queries', () => {
    expect(searchTasks(tasks, '')).toEqual(tasks);
    expect(searchTasks(tasks, '   ')).toEqual(tasks);
    expect(searchTasks(tasks, '')).not.toBe(tasks);
  });

  it('should match titles regardless of case and accents', () => {
    expect(searchTasks(tasks, 'PREPARER')).toEqual([base]);
    expect(searchTasks(tasks, 'revision TECNICA')).toEqual([another]);
  });

  it('should search full descriptions', () => {
    expect(searchTasks(tasks, 'final invoice')).toEqual([base]);
  });

  it('should search email addresses', () => {
    expect(searchTasks(tasks, 'dev@example.com')).toEqual([another]);
  });

  it('should search assignees and requesters and tolerate missing people', () => {
    expect(searchTasks(tasks, 'alex')).toEqual([base]);
    expect(searchTasks(tasks, 'maria')).toEqual([base]);
  });

  it('should require all words even when they occur in different fields', () => {
    expect(searchTasks(tasks, '  maria   invoice  ')).toEqual([base]);
    expect(searchTasks(tasks, 'maria application')).toEqual([]);
  });

  it('should return no results for a nonmatching query', () => {
    expect(searchTasks(tasks, 'unrelated')).toEqual([]);
  });

  it('should preserve the original array, its order and its objects', () => {
    const frozenTasks = Object.freeze([...tasks]);
    const snapshot = JSON.stringify(frozenTasks);
    const results = searchTasks(frozenTasks, 'revision');

    expect(results).toEqual([another]);
    expect(results[0]).toBe(another);
    expect(JSON.stringify(frozenTasks)).toBe(snapshot);
  });
});


describe('filterTasks', () => {
  const makeTask = (id: number, status: TaskStatus, priority: TaskPriority, name: string): TaskInterface => ({
    id, status, priority, name,
    description: 'Invoice review',
    email: 'test@example.com',
    creationDate: new Date(2026, 11, 17),
    dueDate: null
  });

  const tasks = [
    makeTask(1, TaskStatus.Pending, TaskPriority.High, 'Alpha'),
    makeTask(2, TaskStatus.InProgress, TaskPriority.Medium, 'Beta'),
    makeTask(3, TaskStatus.Completed, TaskPriority.Low, 'Gamma'),
    makeTask(4, TaskStatus.Completed, TaskPriority.High, 'Delta')
  ];

  it('should return all tasks when no filters are active', () => {
    expect(filterTasks(tasks, '')).toEqual(tasks);
  });

  it('should filter by each status independently', () => {
    expect(filterTasks(tasks, '', TaskStatus.Pending)).toEqual([tasks[0]]);
    expect(filterTasks(tasks, '', TaskStatus.InProgress)).toEqual([tasks[1]]);
    expect(filterTasks(tasks, '', TaskStatus.Completed)).toEqual([tasks[2], tasks[3]]);
  });

  it('should filter by each priority independently', () => {
    expect(filterTasks(tasks, '', null, TaskPriority.Low)).toEqual([tasks[2]]);
    expect(filterTasks(tasks, '', null, TaskPriority.Medium)).toEqual([tasks[1]]);
    expect(filterTasks(tasks, '', null, TaskPriority.High)).toEqual([tasks[0], tasks[3]]);
  });

  it('should combine search, status and priority using AND', () => {
    expect(filterTasks(tasks, 'delta invoice', TaskStatus.Completed, TaskPriority.High)).toEqual([tasks[3]]);
    expect(filterTasks(tasks, 'alpha', TaskStatus.Completed, TaskPriority.High)).toEqual([]);
  });

  it('should return no results for incompatible status and priority', () => {
    expect(filterTasks(tasks, '', TaskStatus.Pending, TaskPriority.Low)).toEqual([]);
  });

  it('should leave the original list and its objects unchanged', () => {
    const source = Object.freeze([...tasks]);
    const snapshot = JSON.stringify(source);
    expect(filterTasks(source, '', null, TaskPriority.High)).toEqual([tasks[0], tasks[3]]);
    expect(filterTasks(source, '', null, TaskPriority.High)[0]).toBe(source[0]);
    expect(JSON.stringify(source)).toBe(snapshot);
  });
});


describe('person and due date filters', () => {
  const today = new Date(2026, 11, 17, 15);
  const base: TaskInterface = {
    id: 1, name: 'Invoice', description: '', email: 'test@example.com',
    creationDate: today, dueDate: new Date(2026, 11, 16, 23),
    status: TaskStatus.Pending, priority: TaskPriority.High,
    assignedTo: 'Alex', taskFrom: 'Maria'
  };
  const tasks: TaskInterface[] = [
    base,
    { ...base, id: 2, assignedTo: ' Benjamin ', taskFrom: 'Alex', dueDate: today },
    { ...base, id: 3, status: TaskStatus.Completed },
    { ...base, id: 4, assignedTo: undefined, taskFrom: undefined, dueDate: null },
    { ...base, id: 5, dueDate: new Date(2026, 11, 23, 23) },
    { ...base, id: 6, dueDate: new Date(2026, 11, 24) }
  ];

  it('should build unique person options from all tasks, preserving the selected value', () => {
    expect(personOptions(tasks, 'assignedTo')).toEqual(['Alex', 'Benjamin']);
    expect(personOptions(tasks, 'taskFrom')).toEqual(['Alex', 'Maria']);
    expect(personOptions([], 'assignedTo', 'Alex')).toEqual(['Alex']);
  });

  it('should match selected people and trim surrounding whitespace', () => {
    expect(filterTasks(tasks, '', null, null, { assignedTo: 'Benjamin' })).toEqual([tasks[1]]);
    expect(filterTasks(tasks, '', null, null, { taskFrom: 'Alex' })).toEqual([tasks[1]]);
  });

  it('should distinguish missing people from all people', () => {
    expect(filterTasks(tasks, '', null, null, { assignedTo: '', taskFrom: '' })).toEqual([tasks[3]]);
    expect(filterTasks(tasks, '', null, null, { assignedTo: null })).toEqual(tasks);
  });

  it('should exclude completed tasks from overdue results', () => {
    expect(filterTasks(tasks, '', null, null, { due: 'overdue', today })).toEqual([tasks[0]]);
  });

  it('should match today regardless of time of day', () => {
    expect(filterTasks(tasks, '', null, null, { due: 'today', today })).toEqual([tasks[1]]);
    expect(filterTasks(tasks, '', null, null, { due: 'today', today: new Date(2026, 11, 17) })).toEqual([tasks[1]]);
  });

  it('should include today and six following days, not the eighth day', () => {
    expect(filterTasks(tasks, '', null, null, { due: 'next7', today })).toEqual([tasks[1], tasks[4]]);
  });

  it('should select tasks without a due date', () => {
    expect(filterTasks(tasks, '', null, null, { due: 'none', today })).toEqual([tasks[3]]);
  });

  it('should combine people and dates with search, status and priority', () => {
    expect(filterTasks(tasks, 'invoice', TaskStatus.Pending, TaskPriority.High,
      { assignedTo: 'Alex', taskFrom: 'Maria', due: 'overdue', today })).toEqual([tasks[0]]);
    expect(filterTasks(tasks, 'invoice', TaskStatus.Completed, TaskPriority.High,
      { assignedTo: 'Alex', due: 'overdue', today })).toEqual([]);
  });
});
