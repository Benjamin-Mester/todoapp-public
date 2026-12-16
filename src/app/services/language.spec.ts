import { TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { PrimeNG } from 'primeng/config';
import { vi } from 'vitest';

import { LanguageService, SUPPORTED_LANGUAGES, isAppLanguage } from './language';

const additionalLanguages = [
  { code: 'it', hello: 'Ciao', today: 'Oggi', clear: 'Cancella', monday: 'lunedì', january: 'gennaio' },
  { code: 'es', hello: 'Hola', today: 'Hoy', clear: 'Borrar', monday: 'lunes', january: 'enero' },
  { code: 'pt', hello: 'Olá', today: 'Hoje', clear: 'Limpar', monday: 'segunda-feira', january: 'janeiro' },
  { code: 'nl', hello: 'Hallo', today: 'Vandaag', clear: 'Wissen', monday: 'maandag', january: 'januari' },
  { code: 'ro', hello: 'Salut', today: 'Astăzi', clear: 'Șterge', monday: 'luni', january: 'ianuarie' }
] as const;

describe('LanguageService', () => {

  let primeNG: PrimeNG;
  let previousLanguage: string | null;
  let previousDocumentLanguage: string;

  beforeEach(() => {
    previousLanguage = localStorage.getItem('language');
    previousDocumentLanguage = document.documentElement.lang;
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

  it('should expose exactly seven supported language codes', () => {
    expect(SUPPORTED_LANGUAGES).toEqual(['en', 'fr', 'it', 'es', 'pt', 'nl', 'ro']);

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
      expect(localeSpy).toHaveBeenLastCalledWith(expect.objectContaining({
        today: locale.today,
        firstDayOfWeek: 1
      }));
    });

    it('should switch to ' + locale.code + ', persist it and localize the calendar', () => {
      const localeSpy = vi.spyOn(primeNG, 'setTranslation');
      const service = TestBed.inject(LanguageService);
      service.setLanguage(locale.code);

      expect(service.language()).toBe(locale.code);
      expect(localStorage.getItem('language')).toBe(locale.code);
      expect(document.documentElement.lang).toBe(locale.code);
      expect(service.translate('TEST', { name: 'Benjamin' })).toBe(locale.hello + ' Benjamin');

      const calendar = localeSpy.mock.calls.at(-1)?.[0];
      expect(calendar).toEqual(expect.objectContaining({
        firstDayOfWeek: 1,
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
      expect(localeSpy).toHaveBeenLastCalledWith(expect.objectContaining({
        today: 'Today',
        firstDayOfWeek: 0
      }));
    });
  }

});
