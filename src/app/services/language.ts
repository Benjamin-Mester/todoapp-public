import {
  Injectable,
  inject,
  signal
} from '@angular/core';

import { TranslateService } from '@ngx-translate/core';
import { PrimeNG } from 'primeng/config';


import { AppLanguage, isAppLanguage, getLanguageOption } from './language-registry';
import { CALENDAR_LOCALES } from './calendar-locales';

export { SUPPORTED_LANGUAGES, isAppLanguage } from './language-registry';
export type { AppLanguage } from './language-registry';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  // ============================================================
  // DEPENDENCY INJECTION
  // ============================================================

  private readonly translateService =
    inject(TranslateService);

  private readonly primeNG = inject(PrimeNG);


  // ============================================================
  // LOCAL STORAGE KEY
  // ============================================================

  private readonly storageKey = 'language';

  // Prevent a slower, superseded request from overwriting the selected locale.
  private languageRequestId = 0;


  // ============================================================
  // LANGUAGE STATE
  // ============================================================

  private readonly languageState =
    signal<AppLanguage>('en');

  readonly language =
    this.languageState.asReadonly();



  // ============================================================
  // CONSTRUCTOR
  // ============================================================

  constructor() {

    const storedLanguage =
      localStorage.getItem(this.storageKey);

    const initialLanguage: AppLanguage =
      isAppLanguage(storedLanguage) ? storedLanguage : 'en';

    this.setLanguage(initialLanguage);

  }


  // ============================================================
  // SET LANGUAGE
  // ============================================================

  setLanguage(language: AppLanguage): void {

    if (!isAppLanguage(language)) {
      return;
    }

    const requestId = ++this.languageRequestId;

    this.translateService.use(language).subscribe({

      next: () => {

        if (requestId !== this.languageRequestId) {
          return;
        }

        this.primeNG.setTranslation(CALENDAR_LOCALES[language]);

        this.languageState.set(language);

        localStorage.setItem(
          this.storageKey,
          language
        );

        document.documentElement.lang = language;
        document.documentElement.dir = getLanguageOption(language).direction;

      },

      error: error => {

        if (requestId !== this.languageRequestId) {
          return;
        }

        console.error(
          'Failed to load language:',
          language,
          error
        );

      }

    });

  }



  // ============================================================
  // TRANSLATE TEXT
  // ============================================================

  translate(
    key: string,
    params?: Record<string, unknown>
  ): string {

    return this.translateService.instant(
      key,
      params
    );

  }

}
