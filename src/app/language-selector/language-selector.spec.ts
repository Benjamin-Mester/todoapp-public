import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { vi } from 'vitest';

import { LanguageSelector } from './language-selector';
import { LanguageService, SUPPORTED_LANGUAGES } from '../services/language';

describe('LanguageSelector', () => {
  let fixture: ComponentFixture<LanguageSelector>;
  let component: LanguageSelector;
  let service: LanguageService;
  let previousLanguage: string | null;
  let previousDocumentLanguage: string;

  beforeEach(async () => {
    previousLanguage = localStorage.getItem('language');
    previousDocumentLanguage = document.documentElement.lang;
    localStorage.removeItem('language');

    await TestBed.configureTestingModule({
      imports: [LanguageSelector],
      providers: [
        provideTranslateService({ fallbackLang: 'en', lang: 'en' })
      ]
    }).compileComponents();

    const translate = TestBed.inject(TranslateService);
    for (const code of SUPPORTED_LANGUAGES) {
      translate.setTranslation(code, {
        LANGUAGE: { SELECT: code === 'fr' ? 'Sélectionner la langue' : 'Select language' }
      });
    }

    service = TestBed.inject(LanguageService);
    fixture = TestBed.createComponent(LanguageSelector);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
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

  it('should create with the current language selected', () => {
    expect(component).toBeTruthy();
    expect(component.language()).toBe('en');
    expect(fixture.nativeElement.textContent).toContain('English');
  });

  it('should offer exactly seven languages with native names and local flags', () => {
    expect(component.options.map(option => option.code)).toEqual([...SUPPORTED_LANGUAGES]);
    expect(component.options.map(option => option.name)).toEqual([
      'English', 'Français', 'Italiano', 'Español', 'Português', 'Nederlands', 'Română'
    ]);
    expect(component.options.map(option => option.flag)).toEqual([
      'flags/gb.png', 'flags/fr.png', 'flags/it.png', 'flags/es.png',
      'flags/pt.png', 'flags/nl.png', 'flags/ro.png'
    ]);
  });

  it('should change and persist language when the select emits a new value', () => {
    fixture.debugElement.query(By.css('p-select'))
      .triggerEventHandler('ngModelChange', 'it');

    expect(service.language()).toBe('it');
    expect(localStorage.getItem('language')).toBe('it');
    expect(document.documentElement.lang).toBe('it');
  });

  it('should follow changes made elsewhere through the shared language service', async () => {
    service.setLanguage('ro');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.language()).toBe('ro');
    expect(fixture.nativeElement.textContent).toContain('Română');
    expect(fixture.nativeElement.querySelector('img.language-flag')?.getAttribute('src'))
      .toBe('flags/ro.png');
  });

  it('should ignore invalid values and the already selected language', () => {
    const spy = vi.spyOn(service, 'setLanguage');
    component.selectLanguage('xx');
    component.selectLanguage(null);
    component.selectLanguage('en');
    expect(spy).not.toHaveBeenCalled();
    expect(service.language()).toBe('en');
  });

  it('should provide a translated accessible name', async () => {
    const combobox = () => fixture.nativeElement.querySelector('[role="combobox"]');
    expect(combobox()?.getAttribute('aria-label')).toBe('Select language');

    service.setLanguage('fr');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(combobox()?.getAttribute('aria-label')).toBe('Sélectionner la langue');
  });
});
