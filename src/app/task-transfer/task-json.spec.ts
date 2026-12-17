import { TaskPriority, TaskStatus, type TaskInterface } from '../task.model';
import { serializeTaskBackup, taskBackupFilename } from './task-json';

describe('Task JSON export', () => {
  const exportedAt = new Date('2026-12-17T17:10:00.123Z');

  function task(overrides: Partial<TaskInterface> = {}): TaskInterface {
    return {
      id: 101, name: 'Échéance', description: 'Line 1\n"Line 2"',
      email: 'test@example.com', assignedTo: 'François', taskFrom: 'Finanças',
      status: TaskStatus.InProgress, priority: TaskPriority.High,
      creationDate: new Date('2026-12-16T10:00:00.000Z'),
      dueDate: new Date('2026-12-18T00:00:00.000Z'),
      ...overrides
    };
  }

  it('should include a stable backup format and schema version', () => {
    const backup = JSON.parse(serializeTaskBackup([task()], exportedAt));
    expect(backup.format).toBe('todoapp');
    expect(backup.schemaVersion).toBe(1);
    expect(backup.exportedAt).toBe(exportedAt.toISOString());
  });

  it('should preserve all task fields including exact timestamps and multilingual text', () => {
    const original = task();
    const backup = JSON.parse(serializeTaskBackup([original], exportedAt));
    expect(backup.tasks[0]).toEqual({
      ...original, creationDate: original.creationDate.toISOString(),
      dueDate: original.dueDate?.toISOString()
    });
  });

  it('should preserve null due dates and omit undefined optional fields', () => {
    const backup = JSON.parse(serializeTaskBackup([
      task({ dueDate: null, assignedTo: undefined, taskFrom: undefined })
    ], exportedAt));
    expect(backup.tasks[0].dueDate).toBeNull();
    expect('assignedTo' in backup.tasks[0]).toBe(false);
    expect('taskFrom' in backup.tasks[0]).toBe(false);
  });

  it('should support a valid empty backup', () => {
    expect(JSON.parse(serializeTaskBackup([], exportedAt)).tasks).toEqual([]);
  });

  it('should preserve all IDs and original task order without mutation', () => {
    const tasks = Object.freeze([Object.freeze(task({ id: 3 })), Object.freeze(task({ id: 1 }))]);
    const snapshot = JSON.stringify(tasks);
    const backup = JSON.parse(serializeTaskBackup(tasks, exportedAt));
    expect(backup.tasks.map((item: TaskInterface) => item.id)).toEqual([3, 1]);
    expect(JSON.stringify(tasks)).toBe(snapshot);
  });

  it('should reject invalid dates rather than silently losing them', () => {
    expect(() => serializeTaskBackup([task({ creationDate: new Date(NaN) })], exportedAt)).toThrow();
  });

  it('should create a timestamped Windows-compatible filename', () => {
    expect(taskBackupFilename(exportedAt)).toBe('todoapp-backup-2026-12-17T17-10-00-123Z.json');
  });
});
