'use client';

import { Award, BookOpen, GraduationCap, Users } from 'lucide-react';
import Image from 'next/image';
import React from 'react';

import { Button } from '@/components/ui/button';
import { useTranslation } from '@/i18n/use-translation';

export const HeroSection: React.FC = () => {
  const { t, language } = useTranslation();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden py-16 text-white sm:py-24 lg:min-h-[94vh] lg:py-28"
    >
      {/* 1. Full Background Mosque Photograph - Crystal Clear View */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-section-mobile.png"
          alt="Jamia Qasimul Uloom Grand Mosque Architecture"
          fill
          sizes="100vw"
          className="object-cover object-center md:hidden"
          priority
          quality={90}
        />
        <Image
          src="/images/hero-section-img.png"
          alt="Jamia Qasimul Uloom Grand Mosque Architecture"
          fill
          sizes="100vw"
          className="hidden object-cover object-center md:block"
          priority
          quality={90}
        />

        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/30 via-black/50 to-black/30 md:hidden" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/60" />
      </div>

      {/* 2. Foreground Content - Majestic Centered Composition */}
      <div className="relative z-10 mx-auto max-w-5xl space-y-7 px-4 text-center sm:space-y-8 sm:px-6 lg:px-8">
        {/* Bismillah Calligraphy Ribbon with Glassmorphism */}
        <div className="border-gold-500/50 text-gold-300 inline-flex items-center gap-2.5 rounded-full border bg-emerald-950/85 px-7 py-2.5 shadow-2xl backdrop-blur-md">
          <span className="font-urdu text-lg leading-normal font-bold tracking-wide sm:text-xl lg:text-2xl">
            {t('hero.bismillah')}
          </span>
        </div>

        {/* Accreditation Subtitle Badge */}
        <p className="text-gold-400 text-xs font-bold tracking-widest uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] sm:text-sm md:text-base">
          {t('hero.badge')}
        </p>

        {/* Main Jaw-dropping Headline */}
        <h1 className="font-serif-title text-ivory-100 mx-auto max-w-5xl text-4xl leading-[1.15] font-extrabold tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] sm:text-6xl md:text-7xl lg:text-[4.5rem] xl:text-[4.875rem]">
          {language === 'ur' ? (
            <span className="font-urdu block text-4xl leading-[2.1] drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] sm:text-6xl md:text-[4.25rem] lg:text-[4.75rem] xl:text-[5.25rem]">
              {t('hero.title')}
            </span>
          ) : (
            <>
              Where{' '}
              <span className="gold-gradient-text drop-shadow-[0_2px_16px_rgba(201,163,74,0.6)]">
                Sacred Knowledge
              </span>{' '}
              Shapes Brighter Futures
            </>
          )}
        </h1>

        {/* Glassmorphic Hadith Card */}
        <div className="border-gold-500/50 text-ivory-100 mx-auto max-w-2xl rounded-2xl border bg-emerald-950/85 p-5 text-sm font-medium italic shadow-2xl drop-shadow-md backdrop-blur-md sm:p-6 sm:text-base md:text-lg">
          {t('hero.hadith')}
        </div>

        {/* Narrative Description */}
        <p className="text-ivory-100 mx-auto max-w-3xl text-base leading-relaxed font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] sm:text-lg md:text-xl">
          {t('hero.description')}
        </p>

        {/* Action CTAs - Both buttons have the same balanced outline aesthetic; gold effect appears only on hover */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <Button
            variant="outline-gold"
            size="lg"
            onClick={() => scrollTo('register')}
            className="px-8 py-4 text-base font-bold shadow-xl backdrop-blur-md transition-all hover:scale-105 sm:text-lg"
          >
            {t('hero.cta.admission')}
          </Button>

          <Button
            variant="outline-gold"
            size="lg"
            onClick={() => scrollTo('courses')}
            className="px-8 py-4 text-base font-bold shadow-xl backdrop-blur-md transition-all hover:scale-105 sm:text-lg"
          >
            {t('hero.cta.courses')}
          </Button>
        </div>

        {/* Floating Ambient Key Stats Bar */}
        <div className="mx-auto mt-14 max-w-4xl pt-8 lg:mt-18">
          <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-4 sm:gap-6">
            <div className="border-gold-500/40 hover:border-gold-400/80 rounded-2xl border bg-emerald-950/85 p-4 shadow-2xl backdrop-blur-md transition-all duration-300 sm:p-5">
              <div className="bg-gold-500/20 text-gold-400 border-gold-400/40 mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border">
                <BookOpen className="h-5 w-5" />
              </div>
              <p className="text-gold-300 font-serif-title text-2xl font-extrabold sm:text-3xl">
                7
              </p>
              <p className="text-ivory-200 mt-1 text-xs font-medium sm:text-sm">
                {t('hero.stats.programs')}
              </p>
            </div>

            <div className="border-gold-500/40 hover:border-gold-400/80 rounded-2xl border bg-emerald-950/85 p-4 shadow-2xl backdrop-blur-md transition-all duration-300 sm:p-5">
              <div className="bg-gold-500/20 text-gold-400 border-gold-400/40 mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border">
                <Award className="h-5 w-5" />
              </div>
              <p className="text-gold-300 font-serif-title text-2xl font-extrabold sm:text-3xl">
                100%
              </p>
              <p className="text-ivory-200 mt-1 text-xs font-medium sm:text-sm">
                {t('hero.stats.sanad')}
              </p>
            </div>

            <div className="border-gold-500/40 hover:border-gold-400/80 rounded-2xl border bg-emerald-950/85 p-4 shadow-2xl backdrop-blur-md transition-all duration-300 sm:p-5">
              <div className="bg-gold-500/20 text-gold-400 border-gold-400/40 mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border">
                <GraduationCap className="h-5 w-5" />
              </div>
              <p className="text-gold-300 font-serif-title text-2xl font-extrabold sm:text-3xl">
                2 Modes
              </p>
              <p className="text-ivory-200 mt-1 text-xs font-medium sm:text-sm">
                {t('hero.stats.modes')}
              </p>
            </div>

            <div className="border-gold-500/40 hover:border-gold-400/80 rounded-2xl border bg-emerald-950/85 p-4 shadow-2xl backdrop-blur-md transition-all duration-300 sm:p-5">
              <div className="bg-gold-500/20 text-gold-400 border-gold-400/40 mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border">
                <Users className="h-5 w-5" />
              </div>
              <p className="text-gold-300 font-serif-title text-2xl font-extrabold sm:text-3xl">
                Ulama
              </p>
              <p className="text-ivory-200 mt-1 text-xs font-medium sm:text-sm">
                {t('hero.stats.scholars')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
