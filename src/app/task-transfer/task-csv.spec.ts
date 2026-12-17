import { TaskPriority, TaskStatus, type TaskInterface } from '../task.model';
import { escapeCsvCell, serializeTaskCsv, taskCsvFilename } from './task-csv';

describe('Task CSV export', () => {
  const task: TaskInterface = {
    id: 123,
    name: 'Échéance',
    description: 'Line 1\n"Line 2"; notes',
    email: 'test@example.com',
    priority: TaskPriority.High,
    assignedTo: 'François',
    taskFrom: 'Finanças',
    creationDate: new Date(2026, 11, 17, 0, 15),
    dueDate: new Date(2026, 11, 18),
    status: TaskStatus.InProgress
  };
  const labels: Record<string, string> = {
    'DETAIL.ID': 'Task ID',
    'OVERVIEW.TITLE': 'Task title',
    'OVERVIEW.DESCRIPTION': 'Description',
    'OVERVIEW.EMAIL': 'E-Mail',
    'OVERVIEW.PRIORITY': 'Priority',
    'DETAIL.ASSIGNED_TO': 'Assigned to',
    'OVERVIEW.TASK_FROM': 'Task from',
    'DETAIL.CREATION_DATE': 'Creation date',
    'OVERVIEW.DUE_DATE': 'Due date',
    'OVERVIEW.STATUS': 'Status',
    'PRIORITY.high': 'High',
    'STATUS.in_progress': 'In Progress'
  };
  const translate = (key: string) => labels[key] ?? key;

  it('should include a UTF-8 BOM and semicolon-delimited headers with CRLF line endings', () => {
    expect(serializeTaskCsv([], translate)).toBe(
      '\uFEFF"Task ID";"Task title";"Description";"E-Mail";"Priority";"Assigned to";"Task from";"Creation date";"Due date";"Status"\r\n'
    );
  });

  it('should export every task field and keep multilingual data', () => {
    expect(serializeTaskCsv([task], translate)).toContain(
      '"123";"Échéance";"Line 1\n""Line 2""; notes";"test@example.com";"High";"François";"Finanças";"2026-12-17";"2026-12-18";"In Progress"\r\n'
    );
  });

  it('should escape quotes, separators and embedded line breaks', () => {
    expect(escapeCsvCell('a;"b"\r\nc')).toBe('"a;""b""\r\nc"');
  });

  it('should prefix formula-like cells with an apostrophe', () => {
    for (const text of ['=1+1', '+123', '-123', '@SUM(A1)', '  =1+1', '\t=1+1', '＝1+1', '＠SUM(A1)', '\ntext']) {
      expect(escapeCsvCell(text)).toBe('"' + "'" + text + '"');
    }
    expect(escapeCsvCell('normal-email@example.com')).toBe('"normal-email@example.com"');
  });

  it('should keep optional fields and a missing due date empty', () => {
    const value = { ...task, dueDate: null };
    delete value.assignedTo;
    delete value.taskFrom;
    expect(serializeTaskCsv([value], translate)).toContain(';"High";"";"";"2026-12-17";"";"In Progress"');
  });

  it('should translate column labels and status and priority values', () => {
    const french: Record<string, string> = {
      'OVERVIEW.TITLE': 'Titre de la tâche',
      'PRIORITY.high': 'Élevée',
      'STATUS.in_progress': 'En cours'
    };
    const localized = (key: string) => french[key] ?? translate(key);
    const csv = serializeTaskCsv([task], localized);
    expect(csv).toContain('"Titre de la tâche"');
    expect(csv).toContain('"Élevée"');
    expect(csv).toContain('"En cours"');
  });

  it('should preserve the local calendar day rather than converting it to UTC', () => {
    expect(serializeTaskCsv([task], translate)).toContain('"2026-12-17";"2026-12-18"');
  });

  it('should not change original tasks when exporting', () => {
    const original = JSON.stringify(task);
    serializeTaskCsv([task], translate);
    expect(JSON.stringify(task)).toBe(original);
  });

  it('should generate a Windows-compatible CSV filename', () => {
    expect(taskCsvFilename(new Date('2026-12-17T10:20:30.123Z')))
      .toBe('todoapp-tasks-2026-12-17T10-20-30-123Z.csv');
  });
});
