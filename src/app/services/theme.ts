import {
  Injectable,
  signal,
  computed,
  effect
} from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  // ============================================================
  // THEME STATE
  // ============================================================

  private readonly storageKey = 'theme';

  private readonly themeState = signal<ThemeMode>(
    localStorage.getItem(this.storageKey) === 'dark'
      ? 'dark'
      : 'light'
  );

  readonly theme = this.themeState.asReadonly();


  // ============================================================
  // COMPUTED THEME VALUES
  // ============================================================

  readonly isDarkMode = computed(
    () => this.theme() === 'dark'
  );


  // ============================================================
  // CONSTRUCTOR
  // ============================================================

  constructor() {

  effect(() => {

    localStorage.setItem(
      this.storageKey,
      this.theme()
    );

    document.documentElement.classList.toggle(
      'app-dark',
      this.isDarkMode()
    );

  });

}


  // ============================================================
  // TOGGLE THEME
  // ============================================================

  toggleTheme(): void {

    this.themeState.update(current =>
      current === 'light'
        ? 'dark'
        : 'light'
    );

  }


  // ============================================================
  // SET THEME
  // ============================================================

  setTheme(theme: ThemeMode): void {

    this.themeState.set(theme);

  }

}
