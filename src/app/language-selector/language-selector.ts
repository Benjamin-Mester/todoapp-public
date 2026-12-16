import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { SelectModule } from 'primeng/select';

import {
  AppLanguage,
  isAppLanguage,
  LanguageService,
  SUPPORTED_LANGUAGES
} from '../services/language';

interface LanguageOption {
  code: AppLanguage;
  name: string;
  flag: string;
}

const LANGUAGE_DETAILS: Record<AppLanguage, Omit<LanguageOption, 'code'>> = {
  en: { name: 'English', flag: 'flags/gb.png' },
  fr: { name: 'Français', flag: 'flags/fr.png' },
  it: { name: 'Italiano', flag: 'flags/it.png' },
  es: { name: 'Español', flag: 'flags/es.png' },
  pt: { name: 'Português', flag: 'flags/pt.png' },
  nl: { name: 'Nederlands', flag: 'flags/nl.png' },
  ro: { name: 'Română', flag: 'flags/ro.png' }
};

@Component({
  selector: 'app-language-selector',
  standalone: true,
  imports: [FormsModule, SelectModule, TranslatePipe],
  templateUrl: './language-selector.html',
  styleUrl: './language-selector.css'
})
export class LanguageSelector {
  private readonly languageService = inject(LanguageService);

  readonly language = this.languageService.language;

  readonly options: LanguageOption[] = SUPPORTED_LANGUAGES.map(code => ({
    code,
    ...LANGUAGE_DETAILS[code]
  }));

  selectLanguage(value: unknown): void {
    if (isAppLanguage(value) && value !== this.language()) {
      this.languageService.setLanguage(value);
    }
  }
}
