'use client';

import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, Send, UserCheck } from 'lucide-react';
import React, { useState } from 'react';

import { SectionHeader } from '@/components/shared/section-header';
import { Button } from '@/components/ui/button';
import { leadershipData } from '@/data/leadership.data';
import { useTranslation } from '@/i18n/use-translation';
import { submitForm } from '@/lib/submit-form';

export const ContactSection: React.FC = () => {
  const { t, language } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMessage(null);
    setIsSubmitting(true);
    const error = await submitForm('/api/contact', formData);
    setIsSubmitting(false);
    setErrorMessage(error);
    if (!error) setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-ivory-100 relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          badge={t('contact.badge')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
          align="center"
        />

        {/* 2-Column Responsive Layout with Synchronized Top and Bottom Baselines */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Faculty & Leadership Cards */}
          <div className="flex flex-col space-y-6 lg:col-span-6">
            {/* Left Column Header with Synchronized Baseline */}
            <div className="border-gold-500/30 flex min-h-[3.5rem] flex-col justify-end border-b pb-2.5 lg:min-h-[3.75rem]">
              <h3 className="font-serif-title text-xl font-bold text-emerald-950 sm:text-2xl lg:text-[1.35rem] xl:text-2xl">
                {language === 'ur' ? 'اکابرین و انتظامیہ' : 'Academic Leadership & Advisory Board'}
              </h3>
            </div>

            {/* Left Column Cards Stack */}
            <div className="flex flex-1 flex-col justify-between space-y-6">
              {/* Card 1: Dr. Abdulrahim Sayed */}
              {leadershipData.map((leader) => (
                <div
                  key={leader.id}
                  className="border-ivory-300 hover:border-gold-500/60 flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-xs transition-all sm:p-7"
                >
                  <div>
                    <div className="mb-2 flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="text-gold-400 font-serif-title border-gold-400/50 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border bg-emerald-900 text-sm font-bold sm:h-14 sm:w-14">
                          <UserCheck className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-serif-title text-lg font-bold text-emerald-950 sm:text-xl">
                            {leader.name[language]}
                          </h4>
                          <p className="text-gold-600 text-xs font-semibold sm:text-sm">
                            {leader.title[language]}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="text-charcoal-600 mt-2 text-xs italic sm:text-sm">
                      {leader.qualification[language]}
                    </p>
                    <p className="text-charcoal-700 mt-2.5 text-sm leading-relaxed sm:text-base">
                      {leader.bio[language]}
                    </p>
                  </div>

                  <div className="border-ivory-200 mt-5 flex flex-wrap items-center gap-5 border-t pt-4 text-xs font-semibold text-emerald-900 sm:text-sm">
                    <a
                      href={`tel:${leader.phone}`}
                      className="hover:text-gold-600 inline-flex items-center gap-2 transition-colors"
                    >
                      <Phone className="text-gold-500 h-4 w-4" />
                      <span dir="ltr">{leader.phone}</span>
                    </a>
                    <a
                      href={`mailto:${leader.email}`}
                      className="hover:text-gold-600 inline-flex items-center gap-2 transition-colors"
                    >
                      <Mail className="text-gold-500 h-4 w-4" />
                      <span dir="ltr">{leader.email}</span>
                    </a>
                  </div>
                </div>
              ))}

              {/* Card 3: Campus Address Card (Green card matching form bottom line) */}
              <div className="text-ivory-100 border-gold-500/40 flex items-start gap-4 rounded-2xl border bg-emerald-950 p-6 shadow-sm">
                <div className="bg-gold-500/20 text-gold-400 border-gold-400/30 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border">
                  <MapPin className="h-6 w-6" />
                </div>
                <div className="space-y-1 text-sm sm:text-base">
                  <h4 className="text-ivory-100 font-serif-title text-base font-bold sm:text-lg">
                    {t('contact.campus')}
                  </h4>
                  <p className="text-ivory-300">{t('top.location')}</p>
                  <p className="text-gold-300 text-xs sm:text-sm">{t('contact.visits')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Inquiry Message Form */}
          <div className="flex flex-col space-y-6 lg:col-span-6">
            {/* Right Column Header matching Left Column Header exactly */}
            <div className="border-gold-500/30 flex min-h-[3.5rem] flex-col justify-end border-b pb-2.5 lg:min-h-[3.75rem]">
              <h3 className="font-serif-title text-xl font-bold text-emerald-950 sm:text-2xl lg:text-[1.35rem] xl:text-2xl">
                {language === 'ur' ? 'پیغام اور دفتری استفسار' : 'Send an Official Message'}
              </h3>
            </div>

            {/* Form Box - Starts aligned with Dr. Sayed's card, ends aligned with Green Card */}
            <div className="border-ivory-300 flex flex-1 flex-col justify-between rounded-2xl border bg-white p-6 shadow-md sm:p-8">
              <div>
                <p className="text-charcoal-600 mb-6 text-sm sm:text-base">
                  {t('contact.formSubtitle')}
                </p>

                {submitted ? (
                  <div className="my-auto space-y-4 p-8 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h4 className="text-xl font-bold text-emerald-950">{t('contact.sent')}</h4>
                    <p className="text-charcoal-600 text-sm sm:text-base">
                      {t('contact.response')}
                    </p>
                    <Button
                      variant="outline"
                      size="md"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
                      }}
                    >
                      {t('contact.sendAnother')}
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-1 flex-col justify-between space-y-4"
                  >
                    <div>
                      <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                        {t('contact.name')}
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t('contact.namePlaceholder')}
                        maxLength={150}
                        className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                          {t('form.email')}
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder={t('contact.emailPlaceholder')}
                          maxLength={254}
                          className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                        />
                      </div>
                      <div>
                        <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                          {t('contact.phone')}
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder={t('contact.phonePlaceholder')}
                          maxLength={32}
                          className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                        {t('contact.subject')}
                      </label>
                      <input
                        type="text"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder={t('contact.subjectPlaceholder')}
                        maxLength={200}
                        className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                      />
                    </div>

                    <div className="flex flex-1 flex-col">
                      <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                        {t('contact.message')}
                      </label>
                      <textarea
                        name="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={t('contact.messagePlaceholder')}
                        maxLength={5000}
                        className="border-ivory-300 min-h-[120px] w-full flex-1 rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                      />
                    </div>

                    {errorMessage && (
                      <div
                        role="alert"
                        className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                      >
                        <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
                        <span>{t(errorMessage)}</span>
                      </div>
                    )}

                    <div className="pt-2">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        variant="primary"
                        size="lg"
                        className="w-full text-base font-bold sm:text-lg"
                      >
                        <Send className="text-gold-400 h-5 w-5" />
                        <span>{isSubmitting ? t('contact.sending') : t('contact.send')}</span>
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
