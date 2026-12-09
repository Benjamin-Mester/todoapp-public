import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { App } from './app';
import { routes } from './app.routes';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { vi } from 'vitest';

@Component({
  selector: 'app-test-overview',
  template: ''
})
class TestOverview {}

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  let originalLanguage: string | null;
  let originalDocumentLanguage: string;

  beforeEach(async () => {
    originalLanguage = localStorage.getItem('language');
    originalDocumentLanguage = document.documentElement.lang;
    localStorage.removeItem('language');

    const wildcardRoute = routes.find(route => route.path === '**')!;

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([
          { path: '', component: TestOverview },
          wildcardRoute
        ]),
        MessageService,
        provideTranslateService({
          fallbackLang: 'en',
          lang: 'en'
        })
      ]
    }).compileComponents();

    const translate = TestBed.inject(TranslateService);

    translate.setTranslation('en', {
      ROUTING: {
        PAGE_NOT_FOUND: 'Page Not Found',
        PAGE_NOT_FOUND_DETAIL:
          'The requested page does not exist. You have been redirected to the task overview.'
      }
    });

    translate.setTranslation('fr', {
      ROUTING: {
        PAGE_NOT_FOUND: 'Page introuvable',
        PAGE_NOT_FOUND_DETAIL:
          'La page demandée n’existe pas. Vous avez été redirigé vers la liste des tâches.'
      }
    });

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();

    if (originalLanguage === null) {
      localStorage.removeItem('language');
    } else {
      localStorage.setItem('language', originalLanguage);
    }

    document.documentElement.lang = originalDocumentLanguage;
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should contain a router outlet', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('router-outlet')
    ).toBeTruthy();
  });

  it('should redirect an unknown route and show an English warning', async () => {
    const router = TestBed.inject(Router);
    const messageSpy = vi.spyOn(TestBed.inject(MessageService), 'add').mockImplementation(() => {});

    component.languageService.setLanguage('en');

    await router.navigateByUrl('/unknown/page');

    expect(router.url).toBe('/');
    expect(messageSpy).toHaveBeenCalledWith({
      severity: 'warn',
      summary: 'Page Not Found',
      detail:
        'The requested page does not exist. You have been redirected to the task overview.'
    });
  });

  it('should redirect an unknown route and show a French warning', async () => {
    const router = TestBed.inject(Router);
    const messageSpy = vi.spyOn(TestBed.inject(MessageService), 'add').mockImplementation(() => {});

    component.languageService.setLanguage('fr');

    await router.navigateByUrl('/unknown/page');

    expect(router.url).toBe('/');
    expect(messageSpy).toHaveBeenCalledWith({
      severity: 'warn',
      summary: 'Page introuvable',
      detail:
        'La page demandée n’existe pas. Vous avez été redirigé vers la liste des tâches.'
    });
  });
});
