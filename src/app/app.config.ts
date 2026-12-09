import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import {
  provideRouter,
  withHashLocation
} from '@angular/router';

import { provideHttpClient } from '@angular/common/http';

import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import {
  provideTranslateService
} from '@ngx-translate/core';

import {
  provideTranslateHttpLoader
} from '@ngx-translate/http-loader';

import { providePrimeNG } from 'primeng/config';

import {
  MessageService,
  ConfirmationService
} from 'primeng/api';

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

    provideHttpClient(),

    // Translation configuration
    provideTranslateService({

      loader: provideTranslateHttpLoader({
        prefix: './i18n/',
        suffix: '.json'
      }),

      fallbackLang: 'en',

      lang: 'en'

    }),

    providePrimeNG({

      theme: {

        preset: Aura,

        options: {
          darkModeSelector: '.app-dark'
        }

      }

    }),

    MessageService,

    ConfirmationService

  ]

};
