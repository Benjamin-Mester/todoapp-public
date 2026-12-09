import { inject } from '@angular/core';
import { Routes } from '@angular/router';

import { MessageService } from 'primeng/api';
import { TranslateService } from '@ngx-translate/core';
import { catchError, map, of } from 'rxjs';

import { TaskManagerComponent } from './task-manager/task-manager';
import { TaskDetail } from './task-detail/task-detail';
import { unsavedChangesGuard } from './guards/unsaved-changes-guard';
import { LanguageService } from './services/language';

export const routes: Routes = [

  // Task overview.
  {
    path: '',
    component: TaskManagerComponent
  },

  // Dedicated task detail view.
  {
    path: 'tasks/:id',
    component: TaskDetail,
    canDeactivate: [unsavedChangesGuard],
    runGuardsAndResolvers: 'pathParamsChange'
  },

  // Task selection by ID.
  {
    path: ':id',
    component: TaskManagerComponent
  },

  // Fallback for unknown routes.
  {
    path: '**',

    redirectTo: () => {

      const messageService = inject(MessageService);

      // Ensure the saved language is initialized.
      inject(LanguageService);

      const translateService = inject(TranslateService);

      const summaryKey = 'ROUTING.PAGE_NOT_FOUND';
      const detailKey = 'ROUTING.PAGE_NOT_FOUND_DETAIL';

      // Wait until translations are available before redirecting.
      return translateService.get([summaryKey, detailKey]).pipe(

        map(translations => {
          const values = translations as Record<string, string>;

          messageService.add({
            severity: 'warn',
            summary: values[summaryKey],
            detail: values[detailKey]
          });

          return '';
        }),

        // Keep the redirect working even if loading translations fails.
        catchError(() => {
          messageService.add({
            severity: 'warn',
            summary: 'Page Not Found',
            detail:
              'The requested page does not exist. You have been redirected to the task overview.'
          });

          return of('');
        })

      );

    }

  }

];
