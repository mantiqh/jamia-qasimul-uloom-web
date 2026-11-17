'use client';

import { ChevronDown, HelpCircle } from 'lucide-react';
import React, { useState } from 'react';

import { SectionHeader } from '@/components/shared/section-header';
import { faqsData } from '@/data/faqs.data';
import { useTranslation } from '@/i18n/use-translation';
import { cn } from '@/lib/utils';

export const FaqSection: React.FC = () => {
  const { t, language } = useTranslation();
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faqs" className="border-ivory-300 relative border-b bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          badge={t('faqs.badge')}
          title={t('faqs.title')}
          subtitle={t('faqs.subtitle')}
          align="center"
        />

        {/* Accordion List */}
        <div className="space-y-4">
          {faqsData.map((faq) => {
            const isOpen = openFaqId === faq.id;

            return (
              <div
                key={faq.id}
                className={cn(
                  'overflow-hidden rounded-xl border transition-all duration-200',
                  isOpen
                    ? 'border-gold-500/80 bg-ivory-50/50 shadow-sm'
                    : 'border-ivory-300 hover:border-gold-500/40 bg-white',
                )}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="focus-visible:ring-gold-500 flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-start focus-visible:ring-2 focus-visible:outline-none sm:p-6"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif-title flex items-center gap-3 text-base font-bold text-emerald-950 sm:text-lg lg:text-xl">
                    <HelpCircle className="text-gold-600 h-5 w-5 shrink-0" />
                    <span>{faq.question[language]}</span>
                  </span>

                  <ChevronDown
                    className={cn(
                      'text-gold-600 h-5 w-5 shrink-0 transition-transform duration-200',
                      isOpen && 'rotate-180 text-emerald-900',
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="border-ivory-200/80 text-charcoal-700 border-t px-6 pt-0 pb-6 text-sm leading-relaxed sm:text-base">
                    <p className="mt-4">{faq.answer[language]}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
