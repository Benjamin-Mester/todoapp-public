import { Component, computed, inject, input, output, signal } from '@angular/core';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import type { TaskInterface } from '../task.model';
import { serializeTaskBackup, taskBackupFilename } from './task-json';
import { parseTaskBackup, TaskImportError } from './task-import-validator';
import { TaskFileDownload } from './task-file-download';
import { serializeTaskCsv, taskCsvFilename } from './task-csv';
import { parseTaskCsv } from './task-csv-import-validator';

@Component({
  selector: 'app-task-transfer',
  standalone: true,
  imports: [ButtonModule, DialogModule, TranslatePipe],
  templateUrl: './task-transfer.html'
})
export class TaskTransfer {
  readonly tasks = input.required<readonly TaskInterface[]>();
  readonly disabled = input(false);
  readonly importRequested = output<TaskInterface[]>();
  readonly replaceRequested = output<TaskInterface[]>();
  readonly replacementPending = signal(false);
  readonly preview = signal<TaskInterface[] | null>(null);
  readonly previewFormat = signal<'json' | 'csv' | null>(null);
  readonly reading = signal(false);
  readonly newCount = computed(() => {
    const ids = new Set(this.tasks().map(task => task.id));
    return (this.preview() ?? []).filter(task => !ids.has(task.id)).length;
  });
  readonly duplicateCount = computed(() => (this.preview()?.length ?? 0) - this.newCount());

  onJsonSelected(input: HTMLInputElement): void {
    const file = input.files?.[0];
    input.value = '';
    if (file) void this.readJsonFile(file);
  }

  onCsvSelected(input: HTMLInputElement): void {
    const file = input.files?.[0];
    input.value = '';
    if (file) void this.readCsvFile(file);
  }

  readJsonFile(file: File): Promise<void> {
    return this.readImportFile(file, 'json');
  }

  readCsvFile(file: File): Promise<void> {
    return this.readImportFile(file, 'csv');
  }

  private async readImportFile(file: File, format: 'json' | 'csv'): Promise<void> {
    if (this.disabled() || this.reading() || this.preview() !== null) return;
    this.reading.set(true);
    try {
      if (file.size > 10 * 1024 * 1024) throw new TaskImportError('file');
      const content = await file.text();
      const imported = format === 'csv' ? parseTaskCsv(content) : parseTaskBackup(content);
      if (!this.disabled()) {
        this.previewFormat.set(format);
        this.preview.set(imported);
      }
    } catch (error) {
      let detail = 'TRANSFER.IMPORT_READ_ERROR';
      if (error instanceof TaskImportError) {
        switch (error.code) {
          case 'file': detail = 'TRANSFER.IMPORT_TOO_LARGE'; break;
          case 'format': detail = format === 'csv' ? 'TRANSFER.CSV_IMPORT_FORMAT' : 'TRANSFER.IMPORT_FORMAT'; break;
          case 'record': detail = 'TRANSFER.IMPORT_RECORD'; break;
          case 'duplicate': detail = 'TRANSFER.IMPORT_DUPLICATE'; break;
        }
      }
      this.messages.add({
        severity: 'error',
        summary: this.translate.instant('TRANSFER.IMPORT_ERROR'),
        detail: this.translate.instant(detail, { row: error instanceof TaskImportError ? error.row : undefined })
      });
    } finally {
      this.reading.set(false);
    }
  }

  closePreview(): void {
    this.replacementPending.set(false);
    this.preview.set(null);
    this.previewFormat.set(null);
  }

  requestReplacement(): void {
    if (this.disabled() || this.reading() || this.preview() === null || this.previewFormat() !== 'json') return;
    this.replacementPending.set(true);
  }

  cancelReplacement(): void {
    this.replacementPending.set(false);
  }

  confirmReplacement(): void {
    const imported = this.preview();
    if (this.disabled() || this.reading() || imported === null || this.previewFormat() !== 'json' || !this.replacementPending()) return;
    this.replaceRequested.emit(imported);
    this.closePreview();
  }

  confirmImport(): void {
    const imported = this.preview();
    if (this.disabled() || this.reading() || imported === null || this.replacementPending() || this.newCount() === 0) return;
    this.importRequested.emit(imported);
    this.closePreview();
  }

  private readonly download = inject(TaskFileDownload);
  private readonly messages = inject(MessageService);
  private readonly translate = inject(TranslateService);

  exportJson(): void {
    if (this.disabled()) return;

    try {
      const now = new Date();
      this.download.save(
        serializeTaskBackup(this.tasks(), now),
        taskBackupFilename(now),
        'application/json;charset=utf-8'
      );
      this.messages.add({
        severity: 'success',
        summary: this.translate.instant('TRANSFER.EXPORT_READY'),
        detail: this.translate.instant('TRANSFER.EXPORT_DETAIL', { count: this.tasks().length })
      });
    } catch {
      this.messages.add({
        severity: 'error',
        summary: this.translate.instant('TRANSFER.EXPORT_ERROR'),
        detail: this.translate.instant('TRANSFER.EXPORT_ERROR_DETAIL')
      });
    }
  }
  exportCsv(): void {
    if (this.disabled()) return;

    try {
      const now = new Date();
      this.download.save(
        serializeTaskCsv(this.tasks(), key => this.translate.instant(key)),
        taskCsvFilename(now),
        'text/csv;charset=utf-8'
      );
      this.messages.add({
        severity: 'success',
        summary: this.translate.instant('TRANSFER.CSV_READY'),
        detail: this.translate.instant('TRANSFER.CSV_DETAIL', { count: this.tasks().length })
      });
    } catch {
      this.messages.add({
        severity: 'error',
        summary: this.translate.instant('TRANSFER.EXPORT_ERROR'),
        detail: this.translate.instant('TRANSFER.CSV_ERROR_DETAIL')
      });
    }
  }

}
