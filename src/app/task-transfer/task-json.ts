import type { TaskInterface } from '../task.model';

export const BACKUP_FORMAT = 'todoapp';
export const BACKUP_VERSION = 1;

export type SerializedTask = Omit<TaskInterface, 'creationDate' | 'dueDate'> & {
  creationDate: string;
  dueDate: string | null;
};

export interface TaskBackup {
  format: typeof BACKUP_FORMAT;
  schemaVersion: typeof BACKUP_VERSION;
  exportedAt: string;
  tasks: SerializedTask[];
}

/** Export the complete saved task collection as a versioned, language-neutral backup. */
export function serializeTaskBackup(
  tasks: readonly TaskInterface[],
  exportedAt = new Date()
): string {
  const backup: TaskBackup = {
    format: BACKUP_FORMAT,
    schemaVersion: BACKUP_VERSION,
    exportedAt: exportedAt.toISOString(),
    tasks: tasks.map(task => ({
      id: task.id,
      name: task.name,
      description: task.description,
      email: task.email,
      creationDate: task.creationDate.toISOString(),
      dueDate: task.dueDate === null ? null : task.dueDate.toISOString(),
      status: task.status,
      priority: task.priority,
      assignedTo: task.assignedTo,
      taskFrom: task.taskFrom
    }))
  };
  return JSON.stringify(backup, null, 2) + '\n';
}

/** UTC timestamp avoids filename characters that are invalid on Windows. */
export function taskBackupFilename(exportedAt: Date): string {
  return 'todoapp-backup-' + exportedAt.toISOString().replace(/[:.]/g, '-') + '.json';
}
