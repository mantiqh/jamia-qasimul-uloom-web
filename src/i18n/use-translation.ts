'use client';

import { useContext } from 'react';

import { I18nContextType } from '@/types/i18n.types';

import { I18nContext } from './i18n-context';

export function useTranslation(): I18nContextType {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}
