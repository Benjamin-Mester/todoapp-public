import { calculateTaskDashboard } from './task-dashboard-stats';
import { TaskStatus, TaskPriority, type TaskInterface } from '../task.model';

describe('Task dashboard statistics', () => {
  const today = new Date(2026, 11, 17, 15);
  const yesterday = new Date(2026, 11, 16, 23);
  const tomorrow = new Date(2026, 11, 18);

  function task(id: number, status: TaskStatus, dueDate: Date | null = null): TaskInterface {
    return {
      id, status, dueDate, name: 'Task ' + id, description: '',
      email: 'test@example.com', priority: TaskPriority.Medium,
      creationDate: new Date(2026, 11, 1)
    };
  }

  it('should return zero for every value with no tasks', () => {
    expect(calculateTaskDashboard([], today)).toEqual({
      total: 0, pending: 0, inProgress: 0, completed: 0,
      overdue: 0, today: 0, completionRate: 0
    });
  });

  it('should count all three statuses and the completion ratio', () => {
    const stats = calculateTaskDashboard([
      task(1, TaskStatus.Pending),
      task(2, TaskStatus.InProgress),
      task(3, TaskStatus.Completed)
    ], today);
    expect(stats.total).toBe(3);
    expect(stats.pending).toBe(1);
    expect(stats.inProgress).toBe(1);
    expect(stats.completed).toBe(1);
    expect(stats.completionRate).toBeCloseTo(1 / 3);
  });

  it('should count overdue open tasks but not completed ones', () => {
    const stats = calculateTaskDashboard([
      task(1, TaskStatus.Pending, yesterday),
      task(2, TaskStatus.InProgress, yesterday),
      task(3, TaskStatus.Completed, yesterday),
      task(4, TaskStatus.Pending, null),
      task(5, TaskStatus.Pending, tomorrow),
      task(6, TaskStatus.Pending, new Date(NaN))
    ], today);
    expect(stats.overdue).toBe(2);
  });

  it('should count every task due on the current calendar day', () => {
    const stats = calculateTaskDashboard([
      task(1, TaskStatus.Pending, new Date(2026, 11, 17, 0)),
      task(2, TaskStatus.Completed, new Date(2026, 11, 17, 23, 59)),
      task(3, TaskStatus.Pending, yesterday),
      task(4, TaskStatus.InProgress, tomorrow),
      task(5, TaskStatus.Pending, null)
    ], today);
    expect(stats.today).toBe(2);
    expect(stats.overdue).toBe(1);
  });

  it('should return a completion rate of one for fully completed tasks', () => {
    expect(calculateTaskDashboard([task(1, TaskStatus.Completed)], today).completionRate).toBe(1);
  });

  it('should not change the original collection or its tasks', () => {
    const tasks = [task(1, TaskStatus.Pending, yesterday), task(2, TaskStatus.Completed)];
    const snapshot = JSON.stringify(tasks);
    Object.freeze(tasks[0]);
    Object.freeze(tasks[1]);
    Object.freeze(tasks);
    calculateTaskDashboard(tasks, today);
    expect(JSON.stringify(tasks)).toBe(snapshot);
  });
});
