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
  let previousDocumentDirection: string | null;

  beforeEach(async () => {
    previousLanguage = localStorage.getItem('language');
    previousDocumentLanguage = document.documentElement.lang;
    previousDocumentDirection = document.documentElement.getAttribute('dir');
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
    if (previousDocumentDirection === null) {
      document.documentElement.removeAttribute('dir');
    } else {
      document.documentElement.setAttribute('dir', previousDocumentDirection);
    }
  });

  it('should create with the current language selected', () => {
    expect(component).toBeTruthy();
    expect(component.language()).toBe('en');
    expect(fixture.nativeElement.textContent).toContain('English');
  });

  it('should offer exactly sixty-three languages with native names and local flags', () => {
    expect(component.options.map(option => option.code)).toEqual([
      'en', 'fr', 'it', 'es', 'pt', 'nl', 'ro', 'de', 'pl', 'ru', 'uk', 'sv', 'el', 'tr', 'hu', 'fi', 'cs', 'zh-CN', 'ja', 'ko', 'hi', 'id', 'vi', 'th', 'ar', 'he', 'fa', 'eo', 'la', 'is', 'fr-CA', 'fr-BE', 'fr-CH', 'fr-LU', 'br', 'oc', 'co', 'eu', 'ca', 'gsw-FR', 'frp', 'pcd', 'und-x-normand', 'und-x-gallo', 'wa', 'gcf-GP', 'gcf-MQ', 'rcf', 'gcr', 'ty', 'wls', 'fud', 'dhv', 'da', 'nb', 'sk', 'sl', 'bg', 'hr', 'sr-Cyrl', 'et', 'lv', 'lt'
    ]);
    expect(component.options.map(option => option.name)).toEqual([
      "English", "Français (France)", "Italiano", "Español", "Português", "Nederlands", "Română", "Deutsch", "Polski", "Русский", "Українська", "Svenska", "Ελληνικά", "Türkçe", "Magyar", "Suomi", "Čeština", "简体中文", "日本語", "한국어", "हिन्दी", "Bahasa Indonesia", "Tiếng Việt", "ไทย", "العربية", "עברית", "فارسی", "Esperanto", "Latina", "Íslenska", "Français (Canada)", "Français (Belgique)", "Français (Suisse)", "Français (Luxembourg)", "[β/FR] Brezhoneg", "[β/FR] Occitan", "[β/FR] Corsu", "[β/FR] Euskara", "[β/FR] Català", "[β/FR] Elsässisch", "[β/FR] Arpitan", "[β/FR] Picard", "[β/FR] Normaund", "[β/FR] Galo", "[β/FR] Walon", "[β/FR] Kréyòl Gwadloup", "[β/FR] Kréyòl Matinik", "[β/FR] Kréol Rényon", "[β/FR] Kréyòl Gwiyann", "[β/FR] Reo Tahiti", "[β/FR] Fakaʻuvea", "[β/FR] Fakafutuna", "[β/FR] Drehu", "Dansk", "Norsk bokmål", "Slovenčina", "Slovenščina", "Български", "Hrvatski", "Српски (ћирилица)", "Eesti", "Latviešu", "Lietuvių"
    ]);
    expect(component.options.map(option => option.flag)).toEqual([
      "flags/gb.png", "flags/fr.png", "flags/it.png", "flags/es.png", "flags/pt.png", "flags/nl.png", "flags/ro.png", "flags/de.png", "flags/pl.png", "flags/ru.png", "flags/ua.png", "flags/se.png", "flags/gr.png", "flags/tr.png", "flags/hu.png", "flags/fi.png", "flags/cz.png", "flags/cn.png", "flags/jp.png", "flags/kr.png", "flags/in.png", "flags/id.png", "flags/vn.png", "flags/th.png", "flags/sa.png", "flags/il.png", "flags/ir.png", null, null, "flags/is.png", "flags/ca.png", "flags/be.png", "flags/ch.png", "flags/lu.png", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "flags/dk.png", "flags/no.png", "flags/sk.png", "flags/si.png", "flags/bg.png", "flags/hr.png", "flags/rs.png", "flags/ee.png", "flags/lv.png", "flags/lt.png"
    ]);
  });

  it('should select a new language using its exact language code', async () => {
    fixture.debugElement.query(By.css('p-select'))
      .triggerEventHandler('ngModelChange', 'zh-CN');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(service.language()).toBe('zh-CN');
    expect(localStorage.getItem('language')).toBe('zh-CN');
    expect(fixture.nativeElement.textContent).toContain('简体中文');
  });

  it('should display a neutral code instead of a national flag for Esperanto', async () => {
    service.setLanguage('eo');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.language-code')?.textContent?.trim()).toBe('EO');
    expect(fixture.nativeElement.querySelector('img.language-flag')).toBeNull();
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

  it('should update document direction through the language dropdown', async () => {
    fixture.debugElement.query(By.css('p-select'))
      .triggerEventHandler('ngModelChange', 'ar');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(document.documentElement.dir).toBe('rtl');
    expect(fixture.nativeElement.textContent).toContain('العربية');

    fixture.debugElement.query(By.css('p-select'))
      .triggerEventHandler('ngModelChange', 'en');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(document.documentElement.dir).toBe('ltr');
    expect(fixture.nativeElement.textContent).toContain('English');
  });

  it('should select and persist Canadian French independently of France', async () => {
    fixture.debugElement.query(By.css('p-select'))
      .triggerEventHandler('ngModelChange', 'fr-CA');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(service.language()).toBe('fr-CA');
    expect(localStorage.getItem('language')).toBe('fr-CA');
    expect(document.documentElement.lang).toBe('fr-CA');
    expect(fixture.nativeElement.textContent).toContain('Français (Canada)');
    expect(fixture.nativeElement.querySelector('img.language-flag')?.getAttribute('src'))
      .toBe('flags/ca.png');
  });

  it('should visibly identify an experimental regional language with French fallback', async () => {
    service.setLanguage('br');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(service.language()).toBe('br');
    expect(fixture.nativeElement.textContent).toContain('[β/FR] Brezhoneg');
    expect(fixture.nativeElement.querySelector('.language-code')?.textContent?.trim()).toBe('BR');
  });

  it('should distinguish Guadeloupe and Martinique Creole using separate region codes', async () => {
    const select = fixture.debugElement.query(By.css('p-select'));
    select.triggerEventHandler('ngModelChange', 'gcf-GP');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(service.language()).toBe('gcf-GP');
    expect(localStorage.getItem('language')).toBe('gcf-GP');
    expect(fixture.nativeElement.textContent).toContain('[β/FR] Kréyòl Gwadloup');
    expect(fixture.nativeElement.querySelector('.language-code')?.textContent?.trim()).toBe('GP');

    select.triggerEventHandler('ngModelChange', 'gcf-MQ');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(service.language()).toBe('gcf-MQ');
    expect(localStorage.getItem('language')).toBe('gcf-MQ');
    expect(document.documentElement.lang).toBe('gcf-MQ');
    expect(fixture.nativeElement.textContent).toContain('[β/FR] Kréyòl Matinik');
    expect(fixture.nativeElement.querySelector('.language-code')?.textContent?.trim()).toBe('MQ');
  });

  it('should select and persist Serbian Cyrillic with the Serbian flag', async () => {
    fixture.debugElement.query(By.css('p-select'))
      .triggerEventHandler('ngModelChange', 'sr-Cyrl');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(service.language()).toBe('sr-Cyrl');
    expect(localStorage.getItem('language')).toBe('sr-Cyrl');
    expect(document.documentElement.lang).toBe('sr-Cyrl');
    expect(document.documentElement.dir).toBe('ltr');
    expect(fixture.nativeElement.textContent).toContain('Српски (ћирилица)');
    expect(fixture.nativeElement.querySelector('img.language-flag')?.getAttribute('src'))
      .toBe('flags/rs.png');
  });

});
