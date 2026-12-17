import { TaskPriority, TaskStatus, type TaskInterface } from '../task.model';
import { BACKUP_FORMAT, BACKUP_VERSION } from './task-json';

export type ImportErrorCode = 'file' | 'format' | 'record' | 'duplicate';
export class TaskImportError extends Error {
  constructor(readonly code: ImportErrorCode, readonly row?: number) {
    super(code);
    this.name = 'TaskImportError';
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseIsoDate(value: unknown): Date | null {
  if (typeof value !== 'string') return null;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString() === value ? date : null;
}

function isStatus(value: unknown): value is TaskStatus {
  return value === TaskStatus.Pending || value === TaskStatus.InProgress || value === TaskStatus.Completed;
}

function isPriority(value: unknown): value is TaskPriority {
  return value === TaskPriority.Low || value === TaskPriority.Medium || value === TaskPriority.High;
}

/** Validate every field before constructing task objects; ignore unrecognized properties. */
export function validateImportedTask(value: unknown, row: number): TaskInterface {
  if (!isRecord(value)) throw new TaskImportError('record', row);
  const { id, name, description, email, status, priority, assignedTo, taskFrom } = value;
  const creationDate = parseIsoDate(value['creationDate']);
  const dueDate = value['dueDate'] === null ? null : parseIsoDate(value['dueDate']);
  if (
    typeof id !== 'number' || !Number.isSafeInteger(id) || id <= 0 ||
    typeof name !== 'string' || name.trim().length === 0 ||
    typeof description !== 'string' ||
    typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !creationDate || (value['dueDate'] !== null && !dueDate) ||
    !isStatus(status) || !isPriority(priority) ||
    (assignedTo !== undefined && typeof assignedTo !== 'string') ||
    (taskFrom !== undefined && typeof taskFrom !== 'string')
  ) throw new TaskImportError('record', row);

  return {
    id, name, description, email, creationDate, dueDate, status, priority,
    ...(assignedTo !== undefined ? { assignedTo } : {}),
    ...(taskFrom !== undefined ? { taskFrom } : {})
  };
}

/** All-or-nothing parse of a versioned TodoApp JSON backup. */
export function parseTaskBackup(content: string): TaskInterface[] {
  let value: unknown;
  try {
    value = JSON.parse(content.replace(/^\uFEFF/, ''));
  } catch {
    throw new TaskImportError('format');
  }
  if (!isRecord(value) || value['format'] !== BACKUP_FORMAT ||
      value['schemaVersion'] !== BACKUP_VERSION ||
      !parseIsoDate(value['exportedAt']) || !Array.isArray(value['tasks'])) {
    throw new TaskImportError('format');
  }

  const seen = new Set<number>();
  return value['tasks'].map((raw, index) => {
    const row = index + 1;
    const task = validateImportedTask(raw, row);
    if (seen.has(task.id)) throw new TaskImportError('duplicate', row);
    seen.add(task.id);
    return task;
  });
}
