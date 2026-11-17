'use client';

import { Award, BookOpen, ClipboardCheck, FileText, UserCheck } from 'lucide-react';
import React from 'react';

import { SectionHeader } from '@/components/shared/section-header';
import { useTranslation } from '@/i18n/use-translation';

export const AdmissionProcessSection: React.FC = () => {
  const { t } = useTranslation();

  const steps = [
    {
      num: '1',
      title: t('process.s1'),
      desc: t('process.s1.desc'),
      icon: BookOpen,
    },
    {
      num: '2',
      title: t('process.s2'),
      desc: t('process.s2.desc'),
      icon: FileText,
    },
    {
      num: '3',
      title: t('process.s3'),
      desc: t('process.s3.desc'),
      icon: ClipboardCheck,
    },
    {
      num: '4',
      title: t('process.s4'),
      desc: t('process.s4.desc'),
      icon: UserCheck,
    },
    {
      num: '5',
      title: t('process.s5'),
      desc: t('process.s5.desc'),
      icon: Award,
    },
  ];

  return (
    <section
      id="process"
      className="bg-ivory-100 border-ivory-300 relative border-b py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader badge={t('process.badge')} title={t('process.title')} align="center" />

        {/* 5-Step Progress Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="border-ivory-300/80 hover:border-gold-500/70 group relative flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-xs transition-all hover:shadow-md"
              >
                {/* Step Number Top Badge */}
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-gold-400 border-gold-400/50 flex h-10 w-10 items-center justify-center rounded-full border bg-emerald-900 text-sm font-bold shadow-xs">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-gold-600 bg-gold-500/10 rounded-full px-3 py-0.5 text-xs font-bold sm:text-sm">
                    Step 0{idx + 1}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif-title group-hover:text-gold-600 mb-2 text-base font-bold text-emerald-950 transition-colors sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="text-charcoal-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
