import { TaskPriority, TaskStatus, type TaskInterface } from '../task.model';
import { serializeTaskBackup } from './task-json';
import { parseTaskBackup, TaskImportError } from './task-import-validator';

describe('JSON task import validation', () => {
  const task: TaskInterface = {
    id: 1, name: 'Échéance', description: 'Line 1\n"Line 2"',
    email: 'test@example.com', assignedTo: 'François', taskFrom: 'Finanças',
    status: TaskStatus.InProgress, priority: TaskPriority.High,
    creationDate: new Date('2026-12-16T10:00:00.000Z'),
    dueDate: new Date('2026-12-18T00:00:00.000Z')
  };
  function payload(): any { return JSON.parse(serializeTaskBackup([task])); }

  it('should restore all exported fields and Date instances in a round trip', () => {
    expect(parseTaskBackup(serializeTaskBackup([task]))).toEqual([task]);
  });

  it('should restore null dates and optional fields', () => {
    const value = { ...task, dueDate: null };
    delete value.assignedTo;
    delete value.taskFrom;
    expect(parseTaskBackup(serializeTaskBackup([value]))).toEqual([value]);
  });

  it('should support an empty backup and UTF-8 BOM', () => {
    expect(parseTaskBackup('\uFEFF' + serializeTaskBackup([]))).toEqual([]);
  });

  it('should reject malformed JSON and unversioned data', () => {
    expect(() => parseTaskBackup('{')).toThrow(TaskImportError);
    expect(() => parseTaskBackup('[]')).toThrow(TaskImportError);
  });

  it('should reject an unknown backup schema version', () => {
    const data = payload();
    data.schemaVersion = 2;
    expect(() => parseTaskBackup(JSON.stringify(data))).toThrow(TaskImportError);
  });

  it('should reject invalid task IDs, status and priority', () => {
    for (const [field, value] of [['id', 0], ['id', 1.5], ['id', '1'], ['status', 'done'], ['priority', 'urgent']]) {
      const data = payload();
      data.tasks[0][field as string] = value;
      expect(() => parseTaskBackup(JSON.stringify(data))).toThrow(TaskImportError);
    }
  });

  it('should reject blank titles, invalid emails and wrong optional field types', () => {
    for (const [field, value] of [['name', ' '], ['email', 'invalid'], ['description', null], ['assignedTo', {}]]) {
      const data = payload();
      data.tasks[0][field as string] = value;
      expect(() => parseTaskBackup(JSON.stringify(data))).toThrow(TaskImportError);
    }
  });

  it('should reject impossible dates and missing date fields', () => {
    const data = payload();
    data.tasks[0].creationDate = '2026-02-30T00:00:00.000Z';
    expect(() => parseTaskBackup(JSON.stringify(data))).toThrow(TaskImportError);
    const missingDue = payload();
    delete missingDue.tasks[0].dueDate;
    expect(() => parseTaskBackup(JSON.stringify(missingDue))).toThrow(TaskImportError);
  });

  it('should reject duplicate IDs inside the backup', () => {
    expect(() => parseTaskBackup(serializeTaskBackup([task, task]))).toThrow(TaskImportError);
  });

  it('should reject the whole backup when one record is invalid and identify its position', () => {
    const data = payload();
    data.tasks.push({ ...data.tasks[0], id: 2, email: '' });
    try {
      parseTaskBackup(JSON.stringify(data));
      throw new Error('Expected validation failure');
    } catch (error) {
      expect(error).toBeInstanceOf(TaskImportError);
      expect((error as TaskImportError).row).toBe(2);
    }
  });

  it('should ignore unknown properties rather than copying them into saved tasks', () => {
    const data = payload();
    data.tasks[0].unexpected = 'extra';
    expect(parseTaskBackup(JSON.stringify(data))).toEqual([task]);
  });
});
