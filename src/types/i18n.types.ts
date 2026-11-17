export type Language = 'en' | 'ur';
export type Direction = 'ltr' | 'rtl';

export interface LocalizedString {
  en: string;
  ur: string;
}

export interface I18nContextType {
  language: Language;
  direction: Direction;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}
