import { LocalizedString } from '@/types/i18n.types';

export interface NavLink {
  href: string;
  label: LocalizedString;
}

export const navigationLinks: NavLink[] = [
  { href: '#home', label: { en: 'Home', ur: 'مرکز' } },
  { href: '#about', label: { en: 'About', ur: 'تعارف' } },
  { href: '#journey', label: { en: 'Journey', ur: 'منہج' } },
  { href: '#courses', label: { en: 'Courses', ur: 'کورسز' } },
  { href: '#modes', label: { en: 'Modes', ur: 'شعبہ جات' } },
  { href: '#process', label: { en: 'Admissions', ur: 'داخلہ' } },
  { href: '#faqs', label: { en: 'FAQs', ur: 'سوالات' } },
  { href: '#contact', label: { en: 'Contact', ur: 'رابطہ' } },
];
