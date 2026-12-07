import { ConfirmationService } from 'primeng/api';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withHashLocation
} from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { providePrimeNG } from 'primeng/config';
import { MessageService } from 'primeng/api';
import Aura from '@primeuix/themes/aura';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
providers: [
  provideBrowserGlobalErrorListeners(),
  provideRouter(
  routes,
  withHashLocation()
),
  provideAnimationsAsync(),

  providePrimeNG({
    theme: {
      preset: Aura
    }
  }),

  MessageService,
  ConfirmationService
]

};
