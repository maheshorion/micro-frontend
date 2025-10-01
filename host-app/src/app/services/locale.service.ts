import { DatePipe, DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, LOCALE_ID, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import {
  SELECTED_LANGUAGE,
  LANGUAGES,
  RTL_LANGUAGES,
} from '../constants/common.constant';
import { Language } from '../models/common.model';
import { TranslocoService } from '@jsverse/transloco';

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly languages = LANGUAGES;
  private defaultLanguage = SELECTED_LANGUAGE;
  private readonly rtlLanguages = RTL_LANGUAGES;
  private localeSubject = new BehaviorSubject<Language>(this.defaultLanguage!);
  locale$ = this.localeSubject.asObservable();

  private timezoneSubject = new BehaviorSubject<string>(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  timezone$ = this.timezoneSubject.asObservable();

  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Inject(LOCALE_ID) defaultLocale: string,
    private translocoService: TranslocoService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    let systemLang = this.defaultLanguage?.code ?? 'en';

    if (isPlatformBrowser(this.platformId)) {
      // Primary: browser language
      const browserLang =
        navigator.language ||
        (navigator.languages && navigator.languages.length
          ? navigator.languages[0]
          : null);

      if (browserLang) {
        // Strip region → "en-US" → "en"
        systemLang = browserLang.split('-')[0];
      } else {
        systemLang = this.defaultLanguage?.code ?? 'en';
      }
    }

    this.defaultLanguage =
      this.languages.find((l) => l.code === systemLang) ?? this.languages[0];

    this.translocoService.setDefaultLang(this.defaultLanguage?.code ?? 'en');

    this.setLanguage(systemLang);

    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    this.timezoneSubject.next(timezone);
  }

  setLanguage(languageCode: string) {
    const language = this.languages.find((l) => l.code === languageCode);
    if (!language) {
      return;
    }

    this.translocoService.setAvailableLangs(
      this.languages.map((lang) => lang.code)
    );
    this.translocoService.setActiveLang(language.code);

    this.document.documentElement.lang = language.code;
    this.document.documentElement.dir = this.rtlLanguages.includes(
      language.code
    )
      ? 'rtl'
      : 'ltr';

    this.localeSubject.next(language);
  }

  setTimezone(timezone: string) {
    this.timezoneSubject.next(timezone);
  }
}
