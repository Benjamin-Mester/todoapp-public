import { inject } from '@angular/core';

import { MessageService } from 'primeng/api';

import { Routes } from '@angular/router';

import {
  TaskManagerComponent
} from './task-manager/task-manager';


export const routes: Routes = [

  // Task overview.
  {
    path: '',
    component: TaskManagerComponent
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

    const messageService =
      inject(MessageService);


    // Display a warning for unknown routes.
    messageService.add({

      severity: 'warn',

      summary: 'Page Not Found',

      detail:
        'The requested page does not exist. You have been redirected to the task overview.'

    });


    // Redirect to the task overview.
    return '';

  }

}

];