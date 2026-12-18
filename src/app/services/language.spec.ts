import { TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { PrimeNG } from 'primeng/config';
import { vi } from 'vitest';

import { LanguageService, SUPPORTED_LANGUAGES, isAppLanguage } from './language';

const additionalLanguages = [
  { code: 'it', hello: 'Ciao', today: 'Oggi', clear: 'Cancella', monday: 'lunedì', january: 'gennaio', firstDay: 1 },
  { code: 'es', hello: 'Hola', today: 'Hoy', clear: 'Borrar', monday: 'lunes', january: 'enero', firstDay: 1 },
  { code: 'pt', hello: 'Olá', today: 'Hoje', clear: 'Limpar', monday: 'segunda-feira', january: 'janeiro', firstDay: 1 },
  { code: 'nl', hello: 'Hallo', today: 'Vandaag', clear: 'Wissen', monday: 'maandag', january: 'januari', firstDay: 1 },
  { code: 'ro', hello: 'Salut', today: 'Astăzi', clear: 'Șterge', monday: 'luni', january: 'ianuarie', firstDay: 1 },
  {"code": "de", "hello": "Hallo", "today": "Heute", "clear": "Löschen", "monday": "Montag", "january": "Januar", "firstDay": 1},
  {"code": "pl", "hello": "Cześć", "today": "Dzisiaj", "clear": "Wyczyść", "monday": "poniedziałek", "january": "styczeń", "firstDay": 1},
  {"code": "ru", "hello": "Привет", "today": "Сегодня", "clear": "Очистить", "monday": "понедельник", "january": "январь", "firstDay": 1},
  {"code": "uk", "hello": "Привіт", "today": "Сьогодні", "clear": "Очистити", "monday": "понеділок", "january": "січень", "firstDay": 1},
  {"code": "sv", "hello": "Hej", "today": "Idag", "clear": "Rensa", "monday": "måndag", "january": "januari", "firstDay": 1},
  {"code": "el", "hello": "Γεια", "today": "Σήμερα", "clear": "Εκκαθάριση", "monday": "Δευτέρα", "january": "Ιανουαρίου", "firstDay": 1},
  {"code": "tr", "hello": "Merhaba", "today": "Bugün", "clear": "Temizle", "monday": "Pazartesi", "january": "Ocak", "firstDay": 1},
  {"code": "hu", "hello": "Szia", "today": "Ma", "clear": "Törlés", "monday": "hétfő", "january": "január", "firstDay": 1},
  {"code": "fi", "hello": "Hei", "today": "Tänään", "clear": "Tyhjennä", "monday": "maanantai", "january": "tammikuu", "firstDay": 1},
  {"code": "cs", "hello": "Ahoj", "today": "Dnes", "clear": "Vymazat", "monday": "pondělí", "january": "leden", "firstDay": 1},
  {"code": "zh-CN", "hello": "你好", "today": "今天", "clear": "清除", "monday": "星期一", "january": "一月", "firstDay": 1},
  {"code": "ja", "hello": "こんにちは", "today": "今日", "clear": "クリア", "monday": "月曜日", "january": "1月", "firstDay": 0},
  {"code": "ko", "hello": "안녕하세요", "today": "오늘", "clear": "지우기", "monday": "월요일", "january": "1월", "firstDay": 0},
  {"code": "hi", "hello": "नमस्ते", "today": "आज", "clear": "साफ़ करें", "monday": "सोमवार", "january": "जनवरी", "firstDay": 0},
  {"code": "id", "hello": "Halo", "today": "Hari ini", "clear": "Hapus", "monday": "Senin", "january": "Januari", "firstDay": 0},
  {"code": "vi", "hello": "Xin chào", "today": "Hôm nay", "clear": "Xóa", "monday": "Thứ Hai", "january": "Tháng 1", "firstDay": 1},
  {"code": "th", "hello": "สวัสดี", "today": "วันนี้", "clear": "ล้าง", "monday": "วันจันทร์", "january": "มกราคม", "firstDay": 0},
  {"code": "ar", "hello": "مرحبًا", "today": "اليوم", "clear": "مسح", "monday": "الاثنين", "january": "يناير", "firstDay": 0},
  {"code": "he", "hello": "שלום", "today": "היום", "clear": "נקה", "monday": "יום שני", "january": "ינואר", "firstDay": 0},
  {"code": "fa", "hello": "سلام", "today": "امروز", "clear": "پاک کردن", "monday": "دوشنبه", "january": "ژانویه", "firstDay": 6},
  {"code": "eo", "hello": "Saluton", "today": "Hodiaŭ", "clear": "Viŝi", "monday": "lundo", "january": "januaro", "firstDay": 1},
  {"code": "la", "hello": "Salve", "today": "Hodie", "clear": "Dele", "monday": "dies Lunae", "january": "Ianuarius", "firstDay": 1},
  {"code": "is", "hello": "Halló", "today": "Í dag", "clear": "Hreinsa", "monday": "mánudagur", "january": "janúar", "firstDay": 0},
  { code: 'fr-CA', hello: 'Bonjour', today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 0 },
  { code: 'fr-BE', hello: 'Bonjour', today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'fr-CH', hello: 'Bonjour', today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'fr-LU', hello: 'Bonjour', today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'br', hello: "Demat", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'oc', hello: "Bonjorn", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'co', hello: "Bonghjornu", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'eu', hello: "Kaixo", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'ca', hello: "Hola", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'gsw-FR', hello: "Güete Tag", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'frp', hello: "Bonjorn", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'pcd', hello: "Bonjour", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'und-x-normand', hello: "Boujou", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'und-x-gallo', hello: "Bonjou", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'wa', hello: "Bondjoû", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'gcf-GP', hello: "Bonjou", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'gcf-MQ', hello: "Bonjou", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'rcf', hello: "Bonzour", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'gcr', hello: "Bèl bonjou", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'ty', hello: "’Ia ora na", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'wls', hello: "Malo", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'fud', hello: "Malo", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  { code: 'dhv', hello: "Bozu", today: 'Aujourd’hui', clear: 'Effacer', monday: 'lundi', january: 'janvier', firstDay: 1 },
  {"code": "da", "hello": "Hej", "today": "I dag", "clear": "Ryd", "monday": "mandag", "january": "januar", "firstDay": 1},
  {"code": "nb", "hello": "Hei", "today": "I dag", "clear": "Tøm", "monday": "mandag", "january": "januar", "firstDay": 1},
  {"code": "sk", "hello": "Ahoj", "today": "Dnes", "clear": "Vymazať", "monday": "pondelok", "january": "január", "firstDay": 1},
  {"code": "sl", "hello": "Živjo", "today": "Danes", "clear": "Počisti", "monday": "ponedeljek", "january": "januar", "firstDay": 1},
  {"code": "bg", "hello": "Здравейте", "today": "Днес", "clear": "Изчистване", "monday": "понеделник", "january": "януари", "firstDay": 1},
  {"code": "hr", "hello": "Bok", "today": "Danas", "clear": "Očisti", "monday": "ponedjeljak", "january": "siječanj", "firstDay": 1},
  {"code": "sr-Cyrl", "hello": "Здраво", "today": "Данас", "clear": "Очисти", "monday": "понедељак", "january": "јануар", "firstDay": 1},
  {"code": "et", "hello": "Tere", "today": "Täna", "clear": "Tühjenda", "monday": "esmaspäev", "january": "jaanuar", "firstDay": 1},
  {"code": "lv", "hello": "Sveiki", "today": "Šodien", "clear": "Notīrīt", "monday": "Pirmdiena", "january": "janvāris", "firstDay": 1},
  {"code": "lt", "hello": "Labas", "today": "Šiandien", "clear": "Išvalyti", "monday": "pirmadienis", "january": "sausis", "firstDay": 1},
] as const;

describe('LanguageService', () => {

  let primeNG: PrimeNG;
  let previousLanguage: string | null;
  let previousDocumentLanguage: string;
  let previousDocumentDirection: string | null;

  beforeEach(() => {
    previousLanguage = localStorage.getItem('language');
    previousDocumentLanguage = document.documentElement.lang;
    previousDocumentDirection = document.documentElement.getAttribute('dir');
    localStorage.removeItem('language');

    TestBed.configureTestingModule({
      providers: [
        provideTranslateService({
          fallbackLang: 'en',
          lang: 'en'
        })
      ]
    });

    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', { TEST: 'Hello {{name}}' });
    translate.setTranslation('fr', { TEST: 'Bonjour {{name}}' });

    for (const locale of additionalLanguages) {
      translate.setTranslation(locale.code, { TEST: locale.hello + ' {{name}}' });
    }

    primeNG = TestBed.inject(PrimeNG);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    TestBed.resetTestingModule();

    if (previousLanguage === null) {
      localStorage.removeItem('language');
    } else {
      localStorage.setItem('language', previousLanguage);
    }

    document.documentElement.lang = previousDocumentLanguage;
    if (previousDocumentDirection === null) {
      document.documentElement.removeAttribute('dir');
    } else {
      document.documentElement.setAttribute('dir', previousDocumentDirection);
    }
  });

  it('should be created', () => {
    expect(TestBed.inject(LanguageService)).toBeTruthy();
  });

  it('should default to English when no language is stored', () => {
    const service = TestBed.inject(LanguageService);
    expect(service.language()).toBe('en');

    expect(localStorage.getItem('language')).toBe('en');
    expect(document.documentElement.lang).toBe('en');
  });

  it('should restore French from localStorage', () => {
    localStorage.setItem('language', 'fr');
    const service = TestBed.inject(LanguageService);
    expect(service.language()).toBe('fr');
    expect(document.documentElement.lang).toBe('fr');
  });

  it('should fall back to English for an unsupported saved language', () => {
    localStorage.setItem('language', 'xx');
    const service = TestBed.inject(LanguageService);
    expect(service.language()).toBe('en');
    expect(localStorage.getItem('language')).toBe('en');
  });

  it('should switch between English and French and persist the selection', () => {

  const service = TestBed.inject(LanguageService);

  service.setLanguage('fr');

  expect(service.language()).toBe('fr');
  expect(localStorage.getItem('language')).toBe('fr');
  expect(document.documentElement.lang).toBe('fr');

  service.setLanguage('en');

  expect(service.language()).toBe('en');
  expect(localStorage.getItem('language')).toBe('en');
  expect(document.documentElement.lang).toBe('en');

});

  it('should apply and restore the PrimeNG calendar locale', () => {
    const localeSpy = vi.spyOn(primeNG, 'setTranslation');
    const service = TestBed.inject(LanguageService);

    expect(localeSpy).toHaveBeenLastCalledWith(expect.objectContaining({
      firstDayOfWeek: 0,
      today: 'Today',
      clear: 'Clear',
      monthNames: expect.arrayContaining(['December']),
      dateFormat: 'dd.mm.yy'
    }));

    service.setLanguage('fr');

    expect(localeSpy).toHaveBeenLastCalledWith(expect.objectContaining({
      firstDayOfWeek: 1,
      today: 'Aujourd’hui',
      clear: 'Effacer',
      dayNamesMin: ['Di', 'Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa'],
      monthNames: expect.arrayContaining(['décembre']),
      dateFormat: 'dd.mm.yy'
    }));

    service.setLanguage('en');

    expect(localeSpy).toHaveBeenLastCalledWith(expect.objectContaining({
      firstDayOfWeek: 0,
      today: 'Today',
      clear: 'Clear'
    }));
  });

  it('should translate text with interpolation parameters in both languages', () => {
    const service = TestBed.inject(LanguageService);
    expect(service.translate('TEST', { name: 'Benjamin' })).toBe('Hello Benjamin');

    service.setLanguage('fr');
    expect(service.translate('TEST', { name: 'Benjamin' })).toBe('Bonjour Benjamin');
  });

  it('should expose exactly sixty-three supported language codes', () => {
    expect(SUPPORTED_LANGUAGES).toEqual(['en', 'fr', 'it', 'es', 'pt', 'nl', 'ro', 'de', 'pl', 'ru', 'uk', 'sv', 'el', 'tr', 'hu', 'fi', 'cs', 'zh-CN', 'ja', 'ko', 'hi', 'id', 'vi', 'th', 'ar', 'he', 'fa', 'eo', 'la', 'is', 'fr-CA', 'fr-BE', 'fr-CH', 'fr-LU', 'br', 'oc', 'co', 'eu', 'ca', 'gsw-FR', 'frp', 'pcd', 'und-x-normand', 'und-x-gallo', 'wa', 'gcf-GP', 'gcf-MQ', 'rcf', 'gcr', 'ty', 'wls', 'fud', 'dhv', 'da', 'nb', 'sk', 'sl', 'bg', 'hr', 'sr-Cyrl', 'et', 'lv', 'lt']);

    for (const code of SUPPORTED_LANGUAGES) {
      expect(isAppLanguage(code)).toBe(true);
    }

    expect(isAppLanguage('xx')).toBe(false);
    expect(isAppLanguage(null)).toBe(false);
    expect(isAppLanguage('constructor')).toBe(false);
  });

  for (const locale of additionalLanguages) {
    it('should restore ' + locale.code + ' from localStorage', () => {
      localStorage.setItem('language', locale.code);
      const localeSpy = vi.spyOn(primeNG, 'setTranslation');
      const service = TestBed.inject(LanguageService);

      expect(service.language()).toBe(locale.code);
      expect(localStorage.getItem('language')).toBe(locale.code);
      expect(document.documentElement.lang).toBe(locale.code);
      expect(document.documentElement.dir).toBe(
        ['ar', 'he', 'fa'].includes(locale.code) ? 'rtl' : 'ltr'
      );
      expect(localeSpy).toHaveBeenLastCalledWith(expect.objectContaining({
        today: locale.today,
        firstDayOfWeek: locale.firstDay
      }));
    });

    it('should switch to ' + locale.code + ', persist it and localize the calendar', () => {
      const localeSpy = vi.spyOn(primeNG, 'setTranslation');
      const service = TestBed.inject(LanguageService);
      service.setLanguage(locale.code);

      expect(service.language()).toBe(locale.code);
      expect(localStorage.getItem('language')).toBe(locale.code);
      expect(document.documentElement.lang).toBe(locale.code);
      expect(document.documentElement.dir).toBe(
        ['ar', 'he', 'fa'].includes(locale.code) ? 'rtl' : 'ltr'
      );
      expect(service.translate('TEST', { name: 'Benjamin' })).toBe(locale.hello + ' Benjamin');

      const calendar = localeSpy.mock.calls.at(-1)?.[0];
      expect(calendar).toEqual(expect.objectContaining({
        firstDayOfWeek: locale.firstDay,
        today: locale.today,
        clear: locale.clear,
        dateFormat: 'dd.mm.yy'
      }));
      expect(calendar?.dayNames).toHaveLength(7);
      expect(calendar?.dayNamesShort).toHaveLength(7);
      expect(calendar?.dayNamesMin).toHaveLength(7);
      expect(calendar?.monthNames).toHaveLength(12);
      expect(calendar?.monthNamesShort).toHaveLength(12);
      expect(calendar?.dayNames?.[1]).toBe(locale.monday);
      expect(calendar?.monthNames?.[0]).toBe(locale.january);

      service.setLanguage('en');
      expect(service.language()).toBe('en');
      expect(localStorage.getItem('language')).toBe('en');
      expect(document.documentElement.lang).toBe('en');
      expect(document.documentElement.dir).toBe('ltr');
      expect(localeSpy).toHaveBeenLastCalledWith(expect.objectContaining({
        today: 'Today',
        firstDayOfWeek: 0
      }));
    });
  }


  it('should reset a stale RTL document when starting in English', () => {
    document.documentElement.dir = 'rtl';
    TestBed.inject(LanguageService);
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('should switch between RTL languages and then back to LTR', () => {
    const service = TestBed.inject(LanguageService);

    for (const code of ['ar', 'he', 'fa'] as const) {
      service.setLanguage(code);
      expect(document.documentElement.lang).toBe(code);
      expect(document.documentElement.dir).toBe('rtl');
    }

    service.setLanguage('de');
    expect(document.documentElement.lang).toBe('de');
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('should keep RTL when an unsupported language is requested', () => {
    const service = TestBed.inject(LanguageService);
    service.setLanguage('ar');
    service.setLanguage('unsupported' as Parameters<LanguageService['setLanguage']>[0]);

    expect(service.language()).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
  });

});
