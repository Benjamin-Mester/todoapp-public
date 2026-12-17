import { TaskStatus, type TaskInterface } from '../task.model';
import { filterTasks } from '../task-manager/task-filter';

export type DashboardFilter =
  'all' | 'pending' | 'in-progress' | 'completed' | 'overdue' | 'today';

export interface TaskDashboardStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  overdue: number;
  today: number;
  completionRate: number;
}

/** Calculate totals from the complete task list, without changing its data. */
export function calculateTaskDashboard(
  tasks: readonly TaskInterface[],
  today = new Date()
): TaskDashboardStats {
  const total = tasks.length;
  const pending = tasks.filter(task => task.status === TaskStatus.Pending).length;
  const inProgress = tasks.filter(task => task.status === TaskStatus.InProgress).length;
  const completed = tasks.filter(task => task.status === TaskStatus.Completed).length;

  // Reuse the same date rules as the task overview filters.
  const overdue = filterTasks(tasks, '', null, null, { due: 'overdue', today }).length;
  const dueToday = filterTasks(tasks, '', null, null, { due: 'today', today }).length;

  return {
    total,
    pending,
    inProgress,
    completed,
    overdue,
    today: dueToday,
    completionRate: total === 0 ? 0 : completed / total
  };
}
