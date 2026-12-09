import {
  Injectable,
  inject,
  signal,
  computed
} from '@angular/core';

import { TranslateService } from '@ngx-translate/core';
import { PrimeNG } from 'primeng/config';


// ============================================================
// SUPPORTED LANGUAGES
// ============================================================

export type AppLanguage = 'en' | 'fr';

// PrimeNG calendar locale. Weekday arrays always start with Sunday.
const CALENDAR_LOCALES = {
  en: {
    dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    dayNamesMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    monthNames: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    monthNamesShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    firstDayOfWeek: 0,
    dateFormat: 'dd.mm.yy',
    today: 'Today',
    clear: 'Clear',
    weekHeader: 'Wk',
    chooseDate: 'Choose date',
    chooseMonth: 'Choose month',
    chooseYear: 'Choose year',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    prevYear: 'Previous year',
    nextYear: 'Next year',
    prevDecade: 'Previous decade',
    nextDecade: 'Next decade'
  },
  fr: {
    dayNames: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
    dayNamesShort: ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'],
    dayNamesMin: ['Di', 'Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa'],
    monthNames: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    monthNamesShort: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
    firstDayOfWeek: 1,
    dateFormat: 'dd.mm.yy',
    today: 'Aujourd’hui',
    clear: 'Effacer',
    weekHeader: 'Sem.',
    chooseDate: 'Choisir une date',
    chooseMonth: 'Choisir un mois',
    chooseYear: 'Choisir une année',
    prevMonth: 'Mois précédent',
    nextMonth: 'Mois suivant',
    prevYear: 'Année précédente',
    nextYear: 'Année suivante',
    prevDecade: 'Décennie précédente',
    nextDecade: 'Décennie suivante'
  }
};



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


  // ============================================================
  // LANGUAGE STATE
  // ============================================================

  private readonly languageState =
    signal<AppLanguage>('en');

  readonly language =
    this.languageState.asReadonly();

  readonly isFrench = computed(() =>
    this.language() === 'fr'
  );


  // ============================================================
  // CONSTRUCTOR
  // ============================================================

  constructor() {

    const storedLanguage =
      localStorage.getItem(this.storageKey);

    const initialLanguage: AppLanguage =
      storedLanguage === 'fr'
        ? 'fr'
        : 'en';

    this.setLanguage(initialLanguage);

  }


  // ============================================================
  // SET LANGUAGE
  // ============================================================

  setLanguage(language: AppLanguage): void {

    this.translateService.use(language).subscribe({

      next: () => {

        this.primeNG.setTranslation(CALENDAR_LOCALES[language]);

        this.languageState.set(language);

        localStorage.setItem(
          this.storageKey,
          language
        );

        document.documentElement.lang = language;

      },

      error: error => {

        console.error(
          'Failed to load language:',
          language,
          error
        );

      }

    });

  }


  // ============================================================
  // TOGGLE LANGUAGE
  // ============================================================

  toggleLanguage(): void {

    const newLanguage: AppLanguage =
      this.language() === 'en'
        ? 'fr'
        : 'en';

    this.setLanguage(newLanguage);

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
