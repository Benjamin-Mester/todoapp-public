import type { TaskInterface, TaskStatus, TaskPriority } from '../task.model';

// Accent- and case-insensitive search for all supported interface languages.
function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase();
}

/**
 * Return a new list without changing task objects or the original list.
 * Every search word must occur, possibly in a different searchable field.
 */
export function searchTasks(
  tasks: readonly TaskInterface[],
  query: string
): TaskInterface[] {
  const terms = normalizeSearchText(query).trim().split(/\s+/).filter(Boolean);

  if (terms.length === 0) {
    return [...tasks];
  }

  return tasks.filter(task => {
    const text = normalizeSearchText([
      task.name,
      task.description,
      task.email,
      task.assignedTo ?? '',
      task.taskFrom ?? ''
    ].join(' '));

    return terms.every(term => text.includes(term));
  });
}

export type PersonField = 'assignedTo' | 'taskFrom';
export type DueFilter = 'overdue' | 'today' | 'next7' | 'none';

export interface AdditionalTaskFilters {
  // null means all; an empty string means no person.
  assignedTo?: string | null;
  taskFrom?: string | null;
  due?: DueFilter | null;
  today?: Date;
}

export function personOptions(
  tasks: readonly TaskInterface[],
  field: PersonField,
  selected: string | null = null
): string[] {
  const values = new Set(tasks.map(task => (task[field] ?? '').trim()).filter(Boolean));
  if (selected) values.add(selected);
  return [...values].sort((a, b) => a.localeCompare(b));
}

function matchesPerson(value: string | undefined, selected: string | null): boolean {
  return selected === null || (value ?? '').trim() === selected;
}

// Compare calendar dates, not elapsed milliseconds (including DST changes).
function dayKey(date: Date): number {
  return date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
}

function matchesDue(task: TaskInterface, filter: DueFilter | null, today: Date): boolean {
  if (filter === null) return true;
  if (filter === 'none') return task.dueDate == null;
  if (!task.dueDate || !Number.isFinite(task.dueDate.getTime())) return false;

  const day = dayKey(task.dueDate);
  const current = dayKey(today);
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 6);

  if (filter === 'overdue') return day < current && task.status !== 'completed';
  if (filter === 'today') return day === current;
  return day >= current && day <= dayKey(end);
}

/**
 * Combine the global search with the selected status and priority.
 * A null filter means that every value for that field is accepted.
 */
export function filterTasks(
  tasks: readonly TaskInterface[],
  query: string,
  status: TaskStatus | null = null,
  priority: TaskPriority | null = null,
  additional: AdditionalTaskFilters = {}
): TaskInterface[] {
  const today = additional.today ?? new Date();
  return searchTasks(tasks, query).filter(task =>
    (status === null || task.status === status) &&
    (priority === null || task.priority === priority) &&
    matchesPerson(task.assignedTo, additional.assignedTo ?? null) &&
    matchesPerson(task.taskFrom, additional.taskFrom ?? null) &&
    matchesDue(task, additional.due ?? null, today)
  );
}
