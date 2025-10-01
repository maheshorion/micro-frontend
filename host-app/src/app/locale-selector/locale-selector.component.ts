import { Component } from '@angular/core';
import { Language } from '../models/common.model';
import { LANGUAGES, SELECTED_LANGUAGE } from '../constants/common.constant';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LanguageFilterPipe } from '../pipes/language-filter.pipe';
import { LocaleService } from '../services/locale.service';

@Component({
  selector: 'app-locale-selector',
  standalone: true,
  imports: [CommonModule, FormsModule, LanguageFilterPipe],
  templateUrl: './locale-selector.component.html',
  styleUrl: './locale-selector.component.scss',
})
export class LocaleSelectorComponent {
  selectedLang: Language = SELECTED_LANGUAGE;
  readonly languages: Language[] = LANGUAGES;
  languageSearch: string = '';

  constructor(private localeService: LocaleService) {
    this.localeService.locale$.subscribe((language) => {
      this.selectedLang = language;
    });
  }

  changeLanguage(language: Language) {
    this.localeService.setLanguage(language.code);
  }
}
