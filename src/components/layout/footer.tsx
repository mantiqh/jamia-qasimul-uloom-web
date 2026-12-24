'use client';

import { Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { coursesData } from '@/data/courses.data';
import { navigationLinks } from '@/data/navigation.data';
import { useTranslation } from '@/i18n/use-translation';

export const Footer: React.FC = () => {
  const { t, language } = useTranslation();

  return (
    <footer className="text-ivory-100 border-gold-500/40 relative overflow-hidden border-t-2 bg-emerald-950">
      {/* Decorative Gold Top Trim */}
      <div className="via-gold-400 h-1 w-full bg-gradient-to-r from-emerald-900 to-emerald-900" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Col 1: Brand & Legacy */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="from-gold-500 border-gold-400 h-14 w-14 shrink-0 overflow-hidden rounded-full border bg-gradient-to-tr to-emerald-900 p-0.5">
                <Image
                  src="/images/logo.png"
                  alt="Jamia Qasimul Uloom Seal"
                  width={56}
                  height={56}
                  className="h-full w-full rounded-full bg-white object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif-title text-ivory-100 text-xl font-bold sm:text-2xl">
                  {t('brand.name')}
                </h3>
                <p className="text-gold-300 text-xs font-medium sm:text-sm">
                  {t('brand.subtitle')}
                </p>
                <p className="font-urdu text-gold-400 text-sm font-bold sm:text-base">
                  جامعہ قاسم العلوم
                </p>
              </div>
            </div>

            <p className="text-ivory-300/80 text-sm leading-relaxed sm:text-base">
              {t('footer.desc')}
            </p>

            <div className="pt-2">
              <span className="border-gold-500/30 text-gold-300 inline-block rounded border bg-emerald-900/80 px-3.5 py-1 text-xs font-semibold sm:text-sm">
                Bangalore, Karnataka, India
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-gold-400 border-gold-500/20 mb-4 border-b pb-2 text-base font-bold tracking-wider uppercase sm:text-lg">
              {t('footer.quickLinks')}
            </h4>
            <ul className="text-ivory-300 space-y-3 text-sm sm:text-base">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-gold-300 group inline-flex items-center gap-2 transition-colors"
                  >
                    <span className="text-gold-500 text-xs opacity-70 transition-opacity group-hover:opacity-100">
                      ❖
                    </span>
                    <span>{link.label[language]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Certified Programs */}
          <div>
            <h4 className="text-gold-400 border-gold-500/20 mb-4 border-b pb-2 text-base font-bold tracking-wider uppercase sm:text-lg">
              {t('footer.programs')}
            </h4>
            <ul className="text-ivory-300 space-y-2.5 text-sm sm:text-base">
              {coursesData.map((course) => (
                <li key={course.id}>
                  <a
                    href="#courses"
                    className="hover:text-gold-300 group inline-flex items-center gap-2 transition-colors"
                  >
                    <span className="text-gold-500 text-xs opacity-70 group-hover:opacity-100">
                      •
                    </span>
                    <span>{course.title[language]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Official Contacts & Advisory */}
          <div className="space-y-4">
            <h4 className="text-gold-400 border-gold-500/20 mb-4 border-b pb-2 text-base font-bold tracking-wider uppercase sm:text-lg">
              {t('footer.contactInfo')}
            </h4>

            <div className="text-ivory-300 space-y-3.5 text-sm sm:text-base">
              <div className="flex items-start gap-2.5">
                <MapPin className="text-gold-400 mt-1 h-4 w-4 shrink-0" />
                <span>Bangalore, Karnataka, India</span>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="text-gold-400 mt-1 h-4 w-4 shrink-0" />
                <a
                  href="mailto:jamiyaqasimululoom01@gmail.com"
                  className="hover:text-gold-300 break-all transition-colors"
                >
                  jamiyaqasimululoom01@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="text-gold-400 mt-1 h-4 w-4 shrink-0" />
                <div className="flex flex-col gap-1.5">
                  <a href="tel:+918495914414" className="hover:text-gold-300 transition-colors">
                    Dr. Sayed: +91 84959 14414
                  </a>
                  <a href="tel:+919568889469" className="hover:text-gold-300 transition-colors">
                    Mufti Sadiq: +91 95688 89469
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-gold-500/20 text-ivory-400/80 mt-14 flex flex-col items-center justify-between gap-4 border-t pt-6 text-center text-xs sm:flex-row sm:text-start sm:text-sm">
          <p>
            © {new Date().getFullYear()} {t('footer.rights')}
          </p>
          <p className="text-gold-400/80 font-medium">
            Waqar • Sacred Heritage • Academic Distinction
          </p>
        </div>
      </div>
    </footer>
  );
};
