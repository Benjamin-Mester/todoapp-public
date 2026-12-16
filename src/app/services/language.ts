import {
  Injectable,
  inject,
  signal
} from '@angular/core';

import { TranslateService } from '@ngx-translate/core';
import { PrimeNG } from 'primeng/config';


// ============================================================
// SUPPORTED LANGUAGES
// ============================================================

export const SUPPORTED_LANGUAGES = [
  'en', 'fr', 'it', 'es', 'pt', 'nl', 'ro'
] as const;

export type AppLanguage = typeof SUPPORTED_LANGUAGES[number];

export function isAppLanguage(value: unknown): value is AppLanguage {
  return SUPPORTED_LANGUAGES.some(language => language === value);
}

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
  },
  it: {
    dayNames: ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'],
    dayNamesShort: ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'],
    dayNamesMin: ['Do', 'Lu', 'Ma', 'Me', 'Gi', 'Ve', 'Sa'],
    monthNames: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
    monthNamesShort: ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'],
    firstDayOfWeek: 1,
    dateFormat: 'dd.mm.yy',
    today: 'Oggi',
    clear: 'Cancella',
    weekHeader: 'Sett.',
    chooseDate: 'Scegli una data',
    chooseMonth: 'Scegli un mese',
    chooseYear: 'Scegli un anno',
    prevMonth: 'Mese precedente',
    nextMonth: 'Mese successivo',
    prevYear: 'Anno precedente',
    nextYear: 'Anno successivo',
    prevDecade: 'Decennio precedente',
    nextDecade: 'Decennio successivo'
  },
  es: {
    dayNames: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
    dayNamesShort: ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'],
    dayNamesMin: ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'],
    monthNames: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
    monthNamesShort: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'],
    firstDayOfWeek: 1,
    dateFormat: 'dd.mm.yy',
    today: 'Hoy',
    clear: 'Borrar',
    weekHeader: 'Sem.',
    chooseDate: 'Seleccionar fecha',
    chooseMonth: 'Seleccionar mes',
    chooseYear: 'Seleccionar año',
    prevMonth: 'Mes anterior',
    nextMonth: 'Mes siguiente',
    prevYear: 'Año anterior',
    nextYear: 'Año siguiente',
    prevDecade: 'Década anterior',
    nextDecade: 'Década siguiente'
  },
  pt: {
    dayNames: ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'],
    dayNamesShort: ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'],
    dayNamesMin: ['Do', 'Se', 'Te', 'Qu', 'Qi', 'Sx', 'Sá'],
    monthNames: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    monthNamesShort: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    firstDayOfWeek: 1,
    dateFormat: 'dd.mm.yy',
    today: 'Hoje',
    clear: 'Limpar',
    weekHeader: 'Sem.',
    chooseDate: 'Selecionar data',
    chooseMonth: 'Selecionar mês',
    chooseYear: 'Selecionar ano',
    prevMonth: 'Mês anterior',
    nextMonth: 'Mês seguinte',
    prevYear: 'Ano anterior',
    nextYear: 'Ano seguinte',
    prevDecade: 'Década anterior',
    nextDecade: 'Década seguinte'
  },
  nl: {
    dayNames: ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'],
    dayNamesShort: ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'],
    dayNamesMin: ['Zo', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za'],
    monthNames: ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
    monthNamesShort: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
    firstDayOfWeek: 1,
    dateFormat: 'dd.mm.yy',
    today: 'Vandaag',
    clear: 'Wissen',
    weekHeader: 'Wk',
    chooseDate: 'Datum kiezen',
    chooseMonth: 'Maand kiezen',
    chooseYear: 'Jaar kiezen',
    prevMonth: 'Vorige maand',
    nextMonth: 'Volgende maand',
    prevYear: 'Vorig jaar',
    nextYear: 'Volgend jaar',
    prevDecade: 'Vorig decennium',
    nextDecade: 'Volgend decennium'
  },
  ro: {
    dayNames: ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'],
    dayNamesShort: ['dum', 'lun', 'mar', 'mie', 'joi', 'vin', 'sâm'],
    dayNamesMin: ['Du', 'Lu', 'Ma', 'Mi', 'Jo', 'Vi', 'Sâ'],
    monthNames: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'],
    monthNamesShort: ['ian', 'feb', 'mar', 'apr', 'mai', 'iun', 'iul', 'aug', 'sept', 'oct', 'nov', 'dec'],
    firstDayOfWeek: 1,
    dateFormat: 'dd.mm.yy',
    today: 'Astăzi',
    clear: 'Șterge',
    weekHeader: 'Săpt.',
    chooseDate: 'Alege data',
    chooseMonth: 'Alege luna',
    chooseYear: 'Alege anul',
    prevMonth: 'Luna precedentă',
    nextMonth: 'Luna următoare',
    prevYear: 'Anul precedent',
    nextYear: 'Anul următor',
    prevDecade: 'Deceniul precedent',
    nextDecade: 'Deceniul următor'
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
