'use client';

import { Compass, Feather, HeartHandshake } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

import { SectionHeader } from '@/components/shared/section-header';
import { useTranslation } from '@/i18n/use-translation';

export const AboutSection: React.FC = () => {
  const { t } = useTranslation();

  const pillars = [
    {
      id: 'pillar-1',
      title: t('about.pillar1.title'),
      desc: t('about.pillar1.desc'),
      icon: Feather,
    },
    {
      id: 'pillar-2',
      title: t('about.pillar2.title'),
      desc: t('about.pillar2.desc'),
      icon: Compass,
    },
    {
      id: 'pillar-3',
      title: t('about.pillar3.title'),
      desc: t('about.pillar3.desc'),
      icon: HeartHandshake,
    },
  ];

  return (
    <section
      id="about"
      className="bg-ivory-100 border-ivory-300 relative overflow-hidden border-b py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader badge={t('about.badge')} title={t('about.title')} align="center" />

        {/* Narrative & Institutional Heritage Block */}
        <div className="border-ivory-300/80 relative mx-auto mb-16 max-w-4xl rounded-2xl border bg-white p-6 shadow-sm sm:p-8">
          {/* Subtle Watermark Seal */}
          <div className="pointer-events-none absolute end-4 top-4 h-24 w-24 opacity-5">
            <Image
              src="/images/logo.png"
              alt="Watermark Seal"
              width={96}
              height={96}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="text-charcoal-700 space-y-4 text-base leading-relaxed sm:text-lg lg:text-xl">
            <p className="font-semibold text-emerald-950">{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
          </div>
        </div>

        {/* 3 Core Value Pillars */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="group border-ivory-300 hover:border-gold-500/60 relative flex flex-col items-center rounded-2xl border bg-white p-8 text-center shadow-xs transition-all duration-300 hover:shadow-md sm:p-9"
              >
                {/* Number Watermark */}
                <div className="text-gold-500/15 font-serif-title absolute end-5 top-4 text-3xl font-extrabold sm:text-4xl">
                  0{idx + 1}
                </div>

                {/* Medallion Icon */}
                <div className="text-gold-400 border-gold-400/50 mb-5 flex h-14 w-14 items-center justify-center rounded-full border-2 bg-emerald-900 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-950 sm:h-16 sm:w-16">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="font-serif-title mb-3 text-xl font-bold text-emerald-950 sm:text-2xl lg:text-[1.625rem]">
                  {pillar.title}
                </h3>

                <p className="text-charcoal-600 text-sm leading-relaxed sm:text-base">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
