'use client';

import { Award, Check, ChevronDown, ChevronUp, Clock, Globe } from 'lucide-react';
import React, { useState } from 'react';

import { IslamicBadge } from '@/components/shared/islamic-badge';
import { SectionHeader } from '@/components/shared/section-header';
import { Button } from '@/components/ui/button';
import { coursesData } from '@/data/courses.data';
import { useTranslation } from '@/i18n/use-translation';
import { cn } from '@/lib/utils';

export const CoursesSection: React.FC = () => {
  const { t, language } = useTranslation();
  const [expandedSyllabusId, setExpandedSyllabusId] = useState<string | null>(null);

  const toggleSyllabus = (id: string) => {
    setExpandedSyllabusId(expandedSyllabusId === id ? null : id);
  };

  const handleEnroll = (courseId: string) => {
    // Select course in form and scroll
    const selectElem = document.getElementById('selectedCourseId') as HTMLSelectElement | null;
    if (selectElem) {
      selectElem.value = courseId;
      selectElem.dispatchEvent(new Event('change', { bubbles: true }));
    }
    const formEl = document.getElementById('register');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="courses" className="text-ivory-100 relative overflow-hidden bg-emerald-950 py-24">
      {/* Background Islamic Geometric Tessellation */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#c9a34a_1.5px,transparent_1.5px)] [background-size:28px_28px] opacity-5" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          badge={t('courses.badge')}
          title={t('courses.title')}
          subtitle={t('courses.subtitle')}
          theme="dark"
          align="center"
        />

        {/* Courses Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {coursesData.map((course) => {
            const isAlim = course.id === 'alimiyat';
            const isExpanded = expandedSyllabusId === course.id;

            return (
              <div
                key={course.id}
                className={cn(
                  'group relative flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300',
                  isAlim
                    ? 'border-gold-400 bg-gradient-to-b from-emerald-900 to-emerald-950 shadow-xl md:col-span-2 lg:col-span-1'
                    : 'border-gold-500/30 hover:border-gold-500/70 bg-emerald-900/60 shadow-md hover:bg-emerald-900/80',
                )}
              >
                {/* Gold Top Trim Accent */}
                <div
                  className={cn(
                    'h-1.5 w-full',
                    isAlim
                      ? 'from-gold-400 via-gold-200 to-gold-500 bg-gradient-to-r'
                      : 'bg-gold-500/40 group-hover:bg-gold-400 transition-colors',
                  )}
                />

                <div className="space-y-4 p-6 sm:p-7">
                  {/* Category & Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-gold-300 text-xs font-bold tracking-wider uppercase sm:text-sm">
                      {course.category[language]}
                    </span>
                    {course.badge && (
                      <IslamicBadge variant="gold" className="py-0.5 text-xs">
                        {course.badge[language]}
                      </IslamicBadge>
                    )}
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="font-serif-title text-ivory-100 group-hover:text-gold-300 text-2xl font-bold transition-colors sm:text-3xl">
                      {course.title[language]}
                    </h3>
                    {course.arabicTitle && (
                      <p className="font-urdu text-gold-400/90 mt-1.5 text-sm font-semibold sm:text-base">
                        {course.arabicTitle}
                      </p>
                    )}
                  </div>

                  {/* Duration & Mode Meta Chips */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-xs sm:text-sm">
                    <span className="border-gold-500/20 text-ivory-200 inline-flex items-center gap-1.5 rounded-md border bg-emerald-950/80 px-3 py-1">
                      <Clock className="text-gold-400 h-4 w-4" />
                      <span>{course.duration[language]}</span>
                    </span>
                    <span className="border-gold-500/20 text-ivory-200 inline-flex items-center gap-1.5 rounded-md border bg-emerald-950/80 px-3 py-1">
                      <Globe className="text-gold-400 h-4 w-4" />
                      <span>{course.mode[language]}</span>
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-ivory-300/90 pt-1 text-sm leading-relaxed sm:text-base">
                    {course.description[language]}
                  </p>

                  {/* Syllabus Toggle */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => toggleSyllabus(course.id)}
                      className="text-gold-400 hover:text-gold-300 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold sm:text-sm"
                    >
                      <span>{t('courses.highlights')}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>

                    {isExpanded && (
                      <ul className="border-gold-500/20 text-ivory-200 animate-fadeIn mt-3 space-y-2 rounded-lg border bg-emerald-950/70 p-3.5 text-xs sm:text-sm">
                        {course.syllabusHighlights[language].map((point, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="text-gold-400 mt-0.5 h-4 w-4 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Footer Action Card */}
                <div className="mt-auto p-6 pt-0">
                  <div className="border-gold-500/20 flex items-center justify-between gap-3 border-t pt-4">
                    <div className="text-gold-300/80 text-xs sm:text-sm">
                      <span className="font-semibold">{t('courses.eligibility')}:</span>{' '}
                      <span>{course.eligibility[language]}</span>
                    </div>
                  </div>

                  <Button
                    variant={isAlim ? 'gold' : 'primary'}
                    size="md"
                    className="mt-4 w-full text-sm font-bold sm:text-base"
                    onClick={() => handleEnroll(course.id)}
                  >
                    <Award className="h-4 w-4 text-emerald-950" />
                    <span>{t('courses.enroll')}</span>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
