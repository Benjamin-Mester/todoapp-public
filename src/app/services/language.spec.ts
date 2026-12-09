import { TestBed } from '@angular/core/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { PrimeNG } from 'primeng/config';
import { vi } from 'vitest';

import { LanguageService } from './language';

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
    expect(service.isFrench()).toBe(false);
    expect(localStorage.getItem('language')).toBe('en');
    expect(document.documentElement.lang).toBe('en');
  });

  it('should restore French from localStorage', () => {
    localStorage.setItem('language', 'fr');
    const service = TestBed.inject(LanguageService);
    expect(service.language()).toBe('fr');
    expect(service.isFrench()).toBe(true);
    expect(document.documentElement.lang).toBe('fr');
  });

  it('should fall back to English for an unsupported saved language', () => {
    localStorage.setItem('language', 'xx');
    const service = TestBed.inject(LanguageService);
    expect(service.language()).toBe('en');
    expect(localStorage.getItem('language')).toBe('en');
  });

  it('should toggle the language and persist the selection', () => {
    const service = TestBed.inject(LanguageService);
    service.toggleLanguage();
    expect(service.language()).toBe('fr');
    expect(localStorage.getItem('language')).toBe('fr');
    expect(document.documentElement.lang).toBe('fr');

    service.toggleLanguage();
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

});
