import { TaskPriority, TaskStatus, type TaskInterface } from '../task.model';
import { TaskImportError } from './task-import-validator';
import { parseTaskCsv } from './task-csv-import-validator';
import { CSV_LOCALES } from './task-csv-locales';
import { serializeTaskCsv } from './task-csv';

describe('Task CSV import validator', () => {
  const keys = [
    'DETAIL.ID', 'OVERVIEW.TITLE', 'OVERVIEW.DESCRIPTION', 'OVERVIEW.EMAIL',
    'OVERVIEW.PRIORITY', 'DETAIL.ASSIGNED_TO', 'OVERVIEW.TASK_FROM',
    'DETAIL.CREATION_DATE', 'OVERVIEW.DUE_DATE', 'OVERVIEW.STATUS'
  ];
  const task: TaskInterface = {
    id: 123, name: 'Échéance', description: 'Line 1\r\n"Line 2"; notes, more',
    email: 'test@example.com', priority: TaskPriority.High, status: TaskStatus.InProgress,
    creationDate: new Date(2026, 11, 17), dueDate: new Date(2026, 11, 18),
    assignedTo: 'François', taskFrom: 'Finanças'
  };

  function translate(lang: keyof typeof CSV_LOCALES): (key: string) => string {
    const locale = CSV_LOCALES[lang];
    const labels: Record<string, string> = Object.fromEntries(keys.map((key, index) => [key, locale.headers[index]]));
    for (const [key, value] of Object.entries(locale.priority)) labels['PRIORITY.' + key] = value;
    for (const [key, value] of Object.entries(locale.status)) labels['STATUS.' + key] = value;
    return key => labels[key] ?? key;
  }

  const header = CSV_LOCALES.en.headers.join(';');
  const validCells = ['123', 'Task', 'Description', 'test@example.com', 'High', 'Alex', 'Maria', '2026-12-17', '2026-12-18', 'Pending'];
  function csv(cells: readonly string[], delimiter = ';'): string {
    return CSV_LOCALES.en.headers.join(delimiter) + '\r\n' + cells.join(delimiter) + '\r\n';
  }

  it('should round-trip native exports from all seven supported languages', () => {
    for (const lang of ['en', 'fr', 'it', 'es', 'pt', 'nl', 'ro'] as const) {
      expect(parseTaskCsv(serializeTaskCsv([task], translate(lang)))).toEqual([task]);
    }
  });

  // Each added language covers all canonical priority and status combinations.
  const expansionLanguages = [
    'de', 'pl', 'ru', 'uk', 'sv', 'el', 'tr',
    'hu', 'fi', 'cs', 'zh-CN', 'ja', 'ko', 'hi',
    'id', 'vi', 'th', 'ar', 'he', 'fa', 'eo',
    'la', 'is', 'fr-CA', 'fr-BE', 'fr-CH', 'fr-LU',
    'br', 'oc', 'co', 'eu', 'ca', 'gsw-FR', 'frp', 'pcd', 'und-x-normand', 'und-x-gallo', 'wa',
    'gcf-GP', 'gcf-MQ', 'rcf', 'gcr', 'ty', 'wls', 'fud', 'dhv',
    'da', 'nb', 'sk', 'sl', 'bg', 'hr', 'sr-Cyrl', 'et', 'lv', 'lt'
  ] as const;

  for (const lang of expansionLanguages) {
    it('should round-trip all priority and status combinations in ' + lang, () => {
      const locale = CSV_LOCALES[lang];
      const tasks: TaskInterface[] = [];

      for (const priority of Object.values(TaskPriority)) {
        for (const status of Object.values(TaskStatus)) {
          const index = tasks.length;
          tasks.push({
            ...task,
            id: 100 + index,
            name: locale.headers[1],
            description: locale.headers[2] + ' – العربية / 中文 / English; "text"\r\n' + locale.status[status],
            priority,
            status,
            dueDate: index % 2 === 0 ? null : task.dueDate
          });
        }
      }

      const csv = serializeTaskCsv(tasks, translate(lang));
      expect(csv).toContain('"' + locale.headers[0] + '"');
      expect(parseTaskCsv(csv)).toEqual(tasks);
    });
  }

  it('should accept unquoted comma-separated files without a BOM', () => {
    const imported = parseTaskCsv(csv(validCells, ','));
    expect(imported[0].name).toBe('Task');
    expect(imported[0].priority).toBe(TaskPriority.High);
  });

  it('should allow columns in a different order with matching headers', () => {
    expect(parseTaskCsv([...CSV_LOCALES.en.headers].reverse().join(';') + '\n' +
      [...validCells].reverse().join(';'))[0].email).toBe('test@example.com');
  });

  it('should allow a header-only file and ignore empty lines', () => {
    expect(parseTaskCsv(header + '\r\n\r\n')).toEqual([]);
  });

  it('should accept null due dates, optional fields and local dotted dates', () => {
    const cells = [...validCells];
    cells[5] = '';
    cells[6] = '';
    cells[7] = '17.12.2026';
    cells[8] = '';
    const imported = parseTaskCsv(csv(cells))[0];
    expect(imported.creationDate).toEqual(new Date(2026, 11, 17));
    expect(imported.dueDate).toBeNull();
    expect(imported.assignedTo).toBeUndefined();
    expect(imported.taskFrom).toBeUndefined();
  });

  it('should accept canonical enum values as well as localized labels', () => {
    const cells = [...validCells];
    cells[4] = 'medium';
    cells[9] = 'in_progress';
    expect(parseTaskCsv(csv(cells))[0].status).toBe(TaskStatus.InProgress);
    expect(parseTaskCsv(csv(cells))[0].priority).toBe(TaskPriority.Medium);
  });

  it('should reject unknown, duplicate or missing headers', () => {
    for (const content of ['', 'a;b', header.replace('Status', 'Priority'), CSV_LOCALES.en.headers.slice(1).join(';')]) {
      expect(() => parseTaskCsv(content)).toThrow(TaskImportError);
    }
  });

  it('should reject malformed quoting and wrong field counts', () => {
    expect(() => parseTaskCsv(header + '\n123;"unfinished')).toThrow(TaskImportError);
    expect(() => parseTaskCsv(csv(validCells.slice(1)))).toThrow(TaskImportError);
    expect(() => parseTaskCsv(csv([...validCells, 'extra']))).toThrow(TaskImportError);
  });

  it('should reject unsafe, missing and malformed IDs', () => {
    for (const id of ['', '0', '-1', '1.5', '1e3', '9007199254740992']) {
      const cells = [...validCells];
      cells[0] = id;
      expect(() => parseTaskCsv(csv(cells))).toThrow(TaskImportError);
    }
  });

  it('should reject invalid titles, emails, priorities and statuses', () => {
    for (const [index, value] of [[1, ' '], [3, 'invalid'], [4, 'Urgent'], [9, 'Done']] as const) {
      const cells = [...validCells];
      cells[index] = value;
      expect(() => parseTaskCsv(csv(cells))).toThrow(TaskImportError);
    }
  });

  it('should reject impossible dates and ambiguous slash dates', () => {
    for (const date of ['2026-02-30', '29.02.2026', '2026-13-01', '01/02/2026', '']) {
      const cells = [...validCells];
      cells[7] = date;
      expect(() => parseTaskCsv(csv(cells))).toThrow(TaskImportError);
    }
  });

  it('should accept valid leap days without UTC date shifts', () => {
    const cells = [...validCells];
    cells[7] = '2024-02-29';
    expect(parseTaskCsv(csv(cells))[0].creationDate).toEqual(new Date(2024, 1, 29));
  });

  it('should reject duplicate IDs in the file', () => {
    expect(() => parseTaskCsv(csv(validCells) + validCells.join(';'))).toThrow(TaskImportError);
  });

  it('should reject the complete file and identify an invalid record', () => {
    const cells = [...validCells];
    cells[0] = '124';
    cells[3] = 'invalid';
    try {
      parseTaskCsv(csv(validCells) + cells.join(';'));
      throw new Error('Expected validation failure');
    } catch (error) {
      expect(error).toBeInstanceOf(TaskImportError);
      expect((error as TaskImportError).row).toBe(3);
    }
  });

  it('should preserve literal apostrophes from spreadsheet-safe CSV values', () => {
    const cells = [...validCells];
    cells[2] = "'=1+1";
    expect(parseTaskCsv(csv(cells))[0].description).toBe("'=1+1");
  });
});
