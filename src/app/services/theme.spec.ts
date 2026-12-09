import { TestBed } from '@angular/core/testing';

import { ThemeService } from './theme';

describe('ThemeService', () => {

  let service: ThemeService;

  // ============================================================
  // TEST SETUP
  // ============================================================

  beforeEach(() => {

    localStorage.removeItem('theme');

    document.documentElement.classList.remove('app-dark');

    TestBed.configureTestingModule({});

  });

  afterEach(() => {

    TestBed.resetTestingModule();

    localStorage.removeItem('theme');

    document.documentElement.classList.remove('app-dark');

  });


  // ============================================================
  // SERVICE INITIALIZATION
  // ============================================================

  it('should be created', () => {

    service = TestBed.inject(ThemeService);

    expect(service).toBeTruthy();

  });


  it('should use light mode by default', () => {

    service = TestBed.inject(ThemeService);

    expect(service.theme()).toBe('light');

  });


  // ============================================================
  // LOAD STORED THEME
  // ============================================================

  it('should restore dark mode from LocalStorage', () => {

    localStorage.setItem('theme', 'dark');

    service = TestBed.inject(ThemeService);

    expect(service.theme()).toBe('dark');

  });


  it('should restore light mode from LocalStorage', () => {

    localStorage.setItem('theme', 'light');

    service = TestBed.inject(ThemeService);

    expect(service.theme()).toBe('light');

  });


  it('should use light mode for an invalid stored theme', () => {

    localStorage.setItem('theme', 'invalid');

    service = TestBed.inject(ThemeService);

    expect(service.theme()).toBe('light');

  });


  // ============================================================
  // TOGGLE THEME
  // ============================================================

  it('should toggle from light to dark mode', () => {

    service = TestBed.inject(ThemeService);

    service.toggleTheme();

    expect(service.theme()).toBe('dark');

  });


  it('should toggle from dark to light mode', () => {

    localStorage.setItem('theme', 'dark');

    service = TestBed.inject(ThemeService);

    service.toggleTheme();

    expect(service.theme()).toBe('light');

  });


  // ============================================================
  // SET THEME
  // ============================================================

  it('should set the requested theme', () => {

    service = TestBed.inject(ThemeService);

    service.setTheme('dark');

    expect(service.theme()).toBe('dark');

    service.setTheme('light');

    expect(service.theme()).toBe('light');

  });


  // ============================================================
  // COMPUTED THEME STATE
  // ============================================================

  it('should correctly calculate isDarkMode', () => {

    service = TestBed.inject(ThemeService);

    expect(service.isDarkMode()).toBe(false);

    service.setTheme('dark');

    expect(service.isDarkMode()).toBe(true);

    service.setTheme('light');

    expect(service.isDarkMode()).toBe(false);

  });


  // ============================================================
  // LOCAL STORAGE PERSISTENCE
  // ============================================================

  it('should save the selected theme to LocalStorage', () => {

    service = TestBed.inject(ThemeService);

    service.setTheme('dark');

    TestBed.tick();

    expect(localStorage.getItem('theme')).toBe('dark');

    service.setTheme('light');

    TestBed.tick();

    expect(localStorage.getItem('theme')).toBe('light');

  });


  // ============================================================
  // GLOBAL PRIME NG THEME CLASS
  // ============================================================

  it('should add the app-dark class in dark mode', () => {

    service = TestBed.inject(ThemeService);

    service.setTheme('dark');

    TestBed.tick();

    expect(
      document.documentElement.classList.contains('app-dark')
    ).toBe(true);

  });


  it('should remove the app-dark class in light mode', () => {

    service = TestBed.inject(ThemeService);

    service.setTheme('dark');

    TestBed.tick();

    expect(
      document.documentElement.classList.contains('app-dark')
    ).toBe(true);

    service.setTheme('light');

    TestBed.tick();

    expect(
      document.documentElement.classList.contains('app-dark')
    ).toBe(false);

  });

});
