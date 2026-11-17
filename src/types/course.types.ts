import { LocalizedString } from './i18n.types';

export interface Course {
  id: string;
  code: string;
  title: LocalizedString;
  arabicTitle?: string;
  category: LocalizedString;
  duration: LocalizedString;
  eligibility: LocalizedString;
  mode: LocalizedString;
  badge?: LocalizedString;
  description: LocalizedString;
  syllabusHighlights: {
    en: string[];
    ur: string[];
  };
  features: {
    en: string[];
    ur: string[];
  };
}
