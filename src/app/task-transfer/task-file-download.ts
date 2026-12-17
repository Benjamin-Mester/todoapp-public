import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TaskFileDownload {
  /** Request a browser download without sending task data to a server. */
  save(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    try {
      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
    } finally {
      anchor.remove();
      // Keep the object URL valid briefly so the browser can read the blob.
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }
}
