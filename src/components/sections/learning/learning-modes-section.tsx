'use client';

import { Building2, Check, Globe } from 'lucide-react';
import React from 'react';

import { IslamicBadge } from '@/components/shared/islamic-badge';
import { SectionHeader } from '@/components/shared/section-header';
import { useTranslation } from '@/i18n/use-translation';

export const LearningModesSection: React.FC = () => {
  const { t } = useTranslation();

  const campusFeatures = [
    'Daily in-person Halaqas and interactive classes with senior Ulama',
    'Full residential boarding and day-scholar arrangements in Bangalore',
    'Extensive physical library with classic Fiqh, Hadith, and Tafseer folios',
    'Congregational prayers, Tazkiyah sessions, and spiritual companionship',
  ];

  const onlineFeatures = [
    'High-definition live interactive lectures with real-time audio/video Q&A',
    'Recorded class archives accessible 24/7 for global timezone revision',
    'Personalized one-on-one Quran recitation and Tajweed assessment',
    'Digital textbooks, syllabus notes, and dedicated WhatsApp scholar desk',
  ];

  return (
    <section id="modes" className="bg-ivory-50 border-ivory-300 relative border-b py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader badge={t('modes.badge')} title={t('modes.title')} align="center" />

        {/* 2-Column Mode Comparison */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Mode 1: Bangalore Physical Campus */}
          <div className="border-ivory-300 hover:border-gold-500/70 group relative flex flex-col justify-between rounded-2xl border-2 bg-white p-8 shadow-sm transition-all hover:shadow-md sm:p-10">
            <div>
              <div className="mb-6 flex items-center justify-between gap-4">
                <div className="text-gold-400 border-gold-400/40 flex h-14 w-14 items-center justify-center rounded-2xl border bg-emerald-900 shadow-xs">
                  <Building2 className="h-7 w-7" />
                </div>
                <IslamicBadge variant="sage">{t('modes.campus.tag')}</IslamicBadge>
              </div>

              <h3 className="font-serif-title mb-3 text-2xl font-bold text-emerald-950 sm:text-3xl">
                {t('modes.campus.title')}
              </h3>

              <p className="text-charcoal-600 mb-6 text-sm leading-relaxed sm:text-base">
                {t('modes.campus.desc')}
              </p>

              <div className="border-ivory-200 space-y-3.5 border-t pt-5">
                <h4 className="text-xs font-bold tracking-wider text-emerald-900 uppercase sm:text-sm">
                  Campus Facilities & Benefits:
                </h4>
                <ul className="text-charcoal-700 space-y-2.5 text-sm sm:text-base">
                  {campusFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-800" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-ivory-200 text-charcoal-600 mt-8 flex items-center justify-between border-t pt-6 text-xs sm:text-sm">
              <span className="font-semibold text-emerald-900">Location:</span>
              <span>Bangalore, Karnataka, India</span>
            </div>
          </div>

          {/* Mode 2: Global Distance Learning */}
          <div className="border-ivory-300 hover:border-gold-500/70 group relative flex flex-col justify-between rounded-2xl border-2 bg-white p-8 shadow-sm transition-all hover:shadow-md sm:p-10">
            <div>
              <div className="mb-6 flex items-center justify-between gap-4">
                <div className="text-gold-400 border-gold-400/40 flex h-14 w-14 items-center justify-center rounded-2xl border bg-emerald-900 shadow-xs">
                  <Globe className="h-7 w-7" />
                </div>
                <IslamicBadge variant="gold">{t('modes.online.tag')}</IslamicBadge>
              </div>

              <h3 className="font-serif-title mb-3 text-2xl font-bold text-emerald-950 sm:text-3xl">
                {t('modes.online.title')}
              </h3>

              <p className="text-charcoal-600 mb-6 text-sm leading-relaxed sm:text-base">
                {t('modes.online.desc')}
              </p>

              <div className="border-ivory-200 space-y-3.5 border-t pt-5">
                <h4 className="text-xs font-bold tracking-wider text-emerald-900 uppercase sm:text-sm">
                  Online Portal Features:
                </h4>
                <ul className="text-charcoal-700 space-y-2.5 text-sm sm:text-base">
                  {onlineFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="text-gold-600 mt-1 h-4 w-4 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-ivory-200 text-charcoal-600 mt-8 flex items-center justify-between border-t pt-6 text-xs">
              <span className="font-semibold text-emerald-900">Accessibility:</span>
              <span>Worldwide via Zoom & Web Portal</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
