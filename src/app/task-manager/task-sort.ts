import type { TaskInterface, TaskPriority, TaskStatus } from '../task.model';

export type TaskSortField = 'name' | 'description' | 'email' | 'priority' |
  'assignedTo' | 'taskFrom' | 'dueDate' | 'status';
export type SortDirection = 'asc' | 'desc';
export interface TaskSort {
  field: TaskSortField;
  direction: SortDirection;
}

const priorityRank: Record<TaskPriority, number> = { low: 0, medium: 1, high: 2 };
const statusRank: Record<TaskStatus, number> = { pending: 0, in_progress: 1, completed: 2 };

function sortValue(task: TaskInterface, field: TaskSortField): string | number | null {
  switch (field) {
    case 'priority': return priorityRank[task.priority] ?? null;
    case 'status': return statusRank[task.status] ?? null;
    case 'dueDate': {
      const time = task.dueDate?.getTime();
      return time !== undefined && Number.isFinite(time) ? time : null;
    }
    default: {
      const text = task[field]?.trim();
      return text || null;
    }
  }
}

/** Sort a copy of the displayed tasks. Empty values stay last in both directions. */
export function sortTasks(
  tasks: readonly TaskInterface[],
  sort: TaskSort | null,
  locale = 'en'
): TaskInterface[] {
  const result = [...tasks];
  if (!sort) return result;

  const collator = new Intl.Collator(locale, { sensitivity: 'base', numeric: true });
  const direction = sort.direction === 'asc' ? 1 : -1;
  return result.sort((a, b) => {
    const left = sortValue(a, sort.field);
    const right = sortValue(b, sort.field);

    if (left === null) return right === null ? 0 : 1;
    if (right === null) return -1;

    const comparison = typeof left === 'number' && typeof right === 'number'
      ? left - right
      : collator.compare(String(left), String(right));
    return direction * comparison;
  });
}
