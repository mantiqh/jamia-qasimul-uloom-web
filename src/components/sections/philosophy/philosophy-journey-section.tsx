'use client';

import {
  Award,
  BookOpen,
  CheckCircle2,
  Heart,
  Lightbulb,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react';
import React from 'react';

import { SectionHeader } from '@/components/shared/section-header';
import { useTranslation } from '@/i18n/use-translation';
import { cn } from '@/lib/utils';

export const PhilosophyJourneySection: React.FC = () => {
  const { t, language } = useTranslation();

  const stages = [
    {
      num: '۰۱',
      enNum: '01',
      title: t('journey.s1.title'),
      desc: t('journey.s1.desc'),
      icon: BookOpen,
    },
    {
      num: '۰۲',
      enNum: '02',
      title: t('journey.s2.title'),
      desc: t('journey.s2.desc'),
      icon: Lightbulb,
    },
    {
      num: '۰۳',
      enNum: '03',
      title: t('journey.s3.title'),
      desc: t('journey.s3.desc'),
      icon: CheckCircle2,
    },
    {
      num: '۰۴',
      enNum: '04',
      title: t('journey.s4.title'),
      desc: t('journey.s4.desc'),
      icon: Heart,
    },
    {
      num: '۰۵',
      enNum: '05',
      title: t('journey.s5.title'),
      desc: t('journey.s5.desc'),
      icon: Award,
    },
  ];

  const advantages = [
    {
      titleEn: 'Qur’anic Centred Pedagogy',
      titleUr: 'قرآنی علوم پر خصوصی بنیاد',
      descEn:
        'Rooting all knowledge in the words of Allah, accurate recitation, and thoughtful exegesis.',
      descUr: 'کلامِ الٰہی کی بنیاد پر تمام علوم کی تدریس، حسنِ قراءت اور فہمِ قرآن پر خاص زور۔',
      icon: BookOpen,
    },
    {
      titleEn: 'Dars-e-Nizami Curriculum',
      titleUr: 'معیاری درسِ نظامی کا نصاب',
      descEn:
        'Centuries of scholarly rigor synthesized into systematic, progressive academic levels.',
      descUr: 'اکابرین کے مرتب کردہ مستند نصاب کے مطابق مرحلہ وار دینی علوم کی تکمیل۔',
      icon: Shield,
    },
    {
      titleEn: 'Qualified & Dedicated Ulama',
      titleUr: 'جید و باصلاحیت علمائے کرام',
      descEn: 'Guidance under renowned scholars, muftis, and educators with connected sanads.',
      descUr: 'دارالعلوم دیوبند اور مستند جامعات کے فارغ التحصیل اساتذہ و مفتیانِ کرام کی سرپرستی۔',
      icon: Users,
    },
    {
      titleEn: 'Dual Modes: Online & Campus',
      titleUr: 'حضوری اور آن لائن دونوں سہولتیں',
      descEn: 'Full-time boarding in Bangalore alongside global distance-learning streams.',
      descUr: 'بنگلور میں پرسکون رہائشی انتظام اور ملکی و غیر ملکی طلبہ کے لیے آن لائن پورٹل۔',
      icon: Sparkles,
    },
  ];

  return (
    <section id="journey" className="border-ivory-300 relative border-b bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          badge={t('journey.badge')}
          title={t('journey.title')}
          subtitle={t('journey.subtitle')}
          align="center"
        />

        {/* The 5-Stage Step Flow - 3 cards top, 2 cards bottom on md:, 5 cards across on lg: */}
        <div className="mb-20 grid grid-cols-1 items-stretch gap-4 md:grid-cols-6 lg:grid-cols-5 lg:gap-6">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            const isFirstRowOnMd = idx < 3;
            return (
              <div
                key={idx}
                className={cn(
                  'bg-ivory-50 border-ivory-300 hover:border-gold-500/60 group relative flex h-full flex-col rounded-2xl border p-5 shadow-xs transition-all hover:shadow-md sm:p-6',
                  isFirstRowOnMd ? 'md:col-span-2 lg:col-span-1' : 'md:col-span-3 lg:col-span-1',
                )}
              >
                {/* 1. Stage Number & Icon Row */}
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-gold-400 border-gold-400/40 flex h-10 w-10 items-center justify-center rounded-full border bg-emerald-900 text-sm font-bold">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-serif-title bg-gold-500/15 text-gold-700 rounded px-3 py-0.5 text-xs font-bold sm:text-sm">
                    {t('journey.stage')} {language === 'ur' ? stage.num : idx + 1}
                  </span>
                </div>

                {/* 2. Structured Heading Box with Fixed Minimum Height for Perfect Horizontal Alignment */}
                <div className="mb-3 flex min-h-[4.25rem] items-center">
                  <h3 className="font-serif-title group-hover:text-gold-600 text-base leading-snug font-bold text-emerald-950 transition-colors sm:text-lg">
                    {stage.title}
                  </h3>
                </div>

                {/* 3. Description Area */}
                <div className="flex-1">
                  <p className="text-charcoal-600 text-sm leading-relaxed sm:text-base">
                    {stage.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4 Pillars of Institutional Excellence */}
        <div className="border-ivory-300/80 mt-8 border-t pt-12">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h3 className="font-serif-title text-2xl font-bold text-emerald-950 sm:text-3xl lg:text-4xl">
              {t('journey.trust')}
            </h3>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((adv, idx) => {
              const Icon = adv.icon;
              return (
                <div
                  key={idx}
                  className="bg-ivory-100/60 border-ivory-300/70 hover:border-gold-500/50 flex h-full flex-col rounded-xl border p-6 transition-all hover:bg-white"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-900/10 text-emerald-900">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="mb-2 text-base font-bold text-emerald-950 sm:text-lg">
                    {language === 'ur' ? adv.titleUr : adv.titleEn}
                  </h4>
                  {language === 'en' && (
                    <p className="font-urdu mb-2 text-sm font-medium text-emerald-900/80 sm:text-base">
                      {adv.titleUr}
                    </p>
                  )}
                  <p className="text-charcoal-600 mt-auto text-sm leading-relaxed sm:text-base">
                    {language === 'ur' ? adv.descUr : adv.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
