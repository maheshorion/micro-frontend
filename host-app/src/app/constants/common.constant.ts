import { Language } from '../models/common.model';

export const LANGUAGES: Language[] = [
  {
    id: 'English (US)',
    code: 'en',
    name: 'English',
    locale: 'en-US',
    currencyCode: 'USD',
  },
  {
    id: 'Spanish',
    code: 'es',
    name: 'Español',
    locale: 'es-ES',
    currencyCode: 'EUR',
  },
  {
    id: 'Chinese (Simplified)',
    code: 'zh',
    name: '中文',
    locale: 'zh-CN',
    currencyCode: 'CNY',
  },
  {
    id: 'Chinese (Traditional)',
    code: 'zh-TW',
    name: '繁體中文',
    locale: 'zh-TW',
    currencyCode: 'TWD',
  },
  {
    id: 'French',
    code: 'fr',
    name: 'Français',
    locale: 'fr-FR',
    currencyCode: 'EUR',
  },
  {
    id: 'German',
    code: 'de',
    name: 'Deutsch',
    locale: 'de-DE',
    currencyCode: 'EUR',
  },
  {
    id: 'Portuguese (Brazil)',
    code: 'pt-BR',
    name: 'Português',
    locale: 'pt-BR',
    currencyCode: 'BRL',
  },
  {
    id: 'Japanese',
    code: 'ja',
    name: '日本語',
    locale: 'ja-JP',
    currencyCode: 'JPY',
  },
  {
    id: 'Korean',
    code: 'ko',
    name: '한국어',
    locale: 'ko-KR',
    currencyCode: 'KRW',
  },
  {
    id: 'Arabic',
    code: 'ar',
    name: 'العربية',
    locale: 'ar-SA',
    currencyCode: 'SAR',
  },
];

export const RTL_LANGUAGES = ['ar'];

export const SELECTED_LANGUAGE =
  LANGUAGES.find((l) => l.code === 'en') ?? LANGUAGES[0];
