import type { TaskInterface } from '../task.model';

const HEADER_KEYS = [
  'DETAIL.ID',
  'OVERVIEW.TITLE',
  'OVERVIEW.DESCRIPTION',
  'OVERVIEW.EMAIL',
  'OVERVIEW.PRIORITY',
  'DETAIL.ASSIGNED_TO',
  'OVERVIEW.TASK_FROM',
  'DETAIL.CREATION_DATE',
  'OVERVIEW.DUE_DATE',
  'OVERVIEW.STATUS'
] as const;

/** Quote every cell, double embedded quotes and mitigate spreadsheet formula injection. */
export function escapeCsvCell(value: string | number): string {
  let text = String(value);
  // Treat formula-like values as text, even after leading whitespace.
  if (/^[\s\u0000-\u001f\u007f\u200b]*[=+\-@＝＋－＠]/u.test(text) ||
      /^[\t\r\n]/.test(text)) {
    text = "'" + text;
  }
  return '"' + text.replace(/"/g, '""') + '"';
}

/** Date-only fields use the same local calendar day as the task overview. */
function calendarDate(date: Date | null): string {
  if (date === null) return '';
  if (!Number.isFinite(date.getTime())) throw new Error('Invalid task date');
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

/** Export all saved tasks as a UTF-8 BOM, semicolon-delimited CSV for spreadsheets. */
export function serializeTaskCsv(
  tasks: readonly TaskInterface[],
  translate: (key: string) => string
): string {
  const rows: (string | number)[][] = [
    HEADER_KEYS.map(key => translate(key)),
    ...tasks.map(task => [
      task.id,
      task.name,
      task.description,
      task.email,
      translate('PRIORITY.' + task.priority),
      task.assignedTo ?? '',
      task.taskFrom ?? '',
      calendarDate(task.creationDate),
      calendarDate(task.dueDate),
      translate('STATUS.' + task.status)
    ])
  ];
  return '\uFEFF' + rows.map(row => row.map(escapeCsvCell).join(';')).join('\r\n') + '\r\n';
}

export function taskCsvFilename(exportedAt: Date): string {
  return 'todoapp-tasks-' + exportedAt.toISOString().replace(/[:.]/g, '-') + '.csv';
}
