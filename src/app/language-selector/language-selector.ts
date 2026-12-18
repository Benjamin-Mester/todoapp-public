import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { SelectModule } from 'primeng/select';

import { LanguageService } from '../services/language';
import {
  isAppLanguage,
  SUPPORTED_LANGUAGES,
  getLanguageOption,
  LanguageOption
} from '../services/language-registry';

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

  readonly options: LanguageOption[] = SUPPORTED_LANGUAGES.map(getLanguageOption);

  selectLanguage(value: unknown): void {
    if (isAppLanguage(value) && value !== this.language()) {
      this.languageService.setLanguage(value);
    }
  }
}
