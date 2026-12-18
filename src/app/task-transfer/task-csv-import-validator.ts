import { TaskPriority, TaskStatus, type TaskInterface } from '../task.model';
import { TaskImportError, validateImportedTask } from './task-import-validator';
import { CSV_LOCALES } from './task-csv-locales';

type CsvLocale = typeof CSV_LOCALES[keyof typeof CSV_LOCALES];
type CsvRecord = { cells: string[]; row: number };

/** Parse quoted and unquoted CSV cells without splitting multiline descriptions. */
function readRows(content: string, separator: ';' | ','): CsvRecord[] {
  const text = content.replace(/^\uFEFF/, '');
  const rows: CsvRecord[] = [];
  let cells: string[] = [];
  let cell = '';
  let state: 'start' | 'plain' | 'quoted' | 'closed' = 'start';
  let row = 1;

  function finishCell(): void {
    cells.push(cell);
    cell = '';
    state = 'start';
  }

  function finishRow(): void {
    finishCell();
    // Excel may append empty records; ignore blank lines only.
    if (!(cells.length === 1 && cells[0] === '')) rows.push({ cells, row });
    cells = [];
    row++;
  }

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (state === 'quoted') {
      if (char === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else state = 'closed';
      } else {
        cell += char;
      }
    } else if (char === separator) {
      finishCell();
    } else if (char === '\r' || char === '\n') {
      if (char === '\r' && text[i + 1] === '\n') i++;
      finishRow();
    } else if (state === 'closed') {
      throw new TaskImportError('format', row);
    } else if (char === '"') {
      if (state !== 'start') throw new TaskImportError('format', row);
      state = 'quoted';
    } else {
      cell += char;
      state = 'plain';
    }
  }

  if ((state as string) === 'quoted') throw new TaskImportError('format', row);
  if (cells.length || cell.length || (state as string) !== 'start') finishRow();
  return rows;
}

function normalize(value: string): string {
  return value.trim().normalize('NFC').toLowerCase();
}

/** Accept exactly the ten published columns, in any order, in one supported language. */
function matchHeader(cells: string[]): { locale: CsvLocale; order: number[] } | null {
  if (cells.length !== 10) return null;
  const normalized = cells.map(normalize);
  if (new Set(normalized).size !== normalized.length) return null;
  for (const locale of Object.values(CSV_LOCALES)) {
    const order = locale.headers.map(header => normalized.indexOf(normalize(header)));
    if (order.every(index => index !== -1)) return { locale, order };
  }
  return null;
}

function enumValue<T extends string>(
  input: string, values: readonly T[], labels: Record<T, string>, row: number
): T {
  const normalized = normalize(input);
  const match = values.find(value =>
    normalized === normalize(value) || normalized === normalize(labels[value])
  );
  if (match === undefined) throw new TaskImportError('record', row);
  return match;
}

/** Restore an unambiguous date as a local calendar day (no timezone shift). */
function localDate(value: string, row: number): string {
  const text = value.trim();
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  // German Excel may save ISO dates using the local dd.mm.yyyy format.
  const dotted = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(text);
  if (!iso && !dotted) throw new TaskImportError('record', row);
  const [year, month, day] = iso
    ? [Number(iso[1]), Number(iso[2]), Number(iso[3])]
    : [Number(dotted![3]), Number(dotted![2]), Number(dotted![1])];
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > 31) {
    throw new TaskImportError('record', row);
  }
  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(0, 0, 0, 0);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    throw new TaskImportError('record', row);
  }
  return date.toISOString();
}

/** Validate every CSV record before returning any tasks. CSV is merge-only, never a backup replacement. */
export function parseTaskCsv(content: string): TaskInterface[] {
  let records: CsvRecord[] | undefined;
  let header: ReturnType<typeof matchHeader> = null;

  for (const separator of [';', ','] as const) {
    try {
      const candidate = readRows(content, separator);
      const matched = candidate.length ? matchHeader(candidate[0].cells) : null;
      if (matched) {
        records = candidate;
        header = matched;
        break;
      }
    } catch (error) {
      if (!(error instanceof TaskImportError)) throw error;
      // Try the other separator. Malformed files are rejected below.
    }
  }
  if (!records || !header) throw new TaskImportError('format');

  const { locale, order } = header;
  const seen = new Set<number>();
  return records.slice(1).map(({ cells, row }) => {
    if (cells.length !== 10) throw new TaskImportError('record', row);
    const [idText, name, description, email, priorityText, assignedTo, taskFrom,
      creationText, dueText, statusText] = order.map(index => cells[index]);
    // Reject scientific notation, fractional and unsafe integer IDs.
    if (!/^[1-9]\d*$/.test(idText.trim())) throw new TaskImportError('record', row);
    const task = validateImportedTask({
      id: Number(idText.trim()), name, description, email,
      priority: enumValue(priorityText, Object.values(TaskPriority), locale.priority, row),
      status: enumValue(statusText, Object.values(TaskStatus), locale.status, row),
      assignedTo: assignedTo.trim() ? assignedTo : undefined,
      taskFrom: taskFrom.trim() ? taskFrom : undefined,
      creationDate: localDate(creationText, row),
      dueDate: dueText.trim() ? localDate(dueText, row) : null
    }, row);
    if (seen.has(task.id)) throw new TaskImportError('duplicate', row);
    seen.add(task.id);
    return task;
  });
}
