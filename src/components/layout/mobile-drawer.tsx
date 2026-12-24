'use client';

import { Mail, Phone, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect } from 'react';

import { LanguageSwitcher } from '@/components/shared/language-switcher';
import { Button } from '@/components/ui/button';
import { navigationLinks } from '@/data/navigation.data';
import { useTranslation } from '@/i18n/use-translation';
import { cn } from '@/lib/utils';

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose }) => {
  const { t, language } = useTranslation();

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div
        className={cn(
          'text-ivory-100 border-gold-500/40 fixed inset-y-0 start-0 flex w-full max-w-xs flex-col justify-between overflow-y-auto border-e bg-emerald-950 p-6 shadow-2xl sm:max-w-sm',
        )}
      >
        <div>
          {/* Header with Close */}
          <div className="border-gold-500/30 flex items-center justify-between border-b pb-4">
            <div className="flex items-center gap-3">
              <div className="from-gold-500 border-gold-400 h-10 w-10 shrink-0 overflow-hidden rounded-full border bg-gradient-to-tr to-emerald-900 p-0.5">
                <Image
                  src="/images/logo.png"
                  alt="Jamia Qasimul Uloom"
                  width={40}
                  height={40}
                  className="h-full w-full rounded-full bg-white object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif-title text-ivory-100 text-base font-bold">
                  {t('brand.name')}
                </span>
                <span className="font-urdu text-gold-400 text-xs font-bold">جامعہ قاسم العلوم</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-ivory-300 border-gold-500/20 cursor-pointer rounded-md border p-2 hover:bg-emerald-900/50 hover:text-white"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Language Switcher */}
          <div className="border-gold-500/20 my-5 flex items-center justify-between rounded-xl border bg-emerald-900/60 p-3">
            <span className="text-gold-300 text-sm font-semibold">Select Language:</span>
            <LanguageSwitcher />
          </div>

          {/* Navigation Links */}
          <nav className="mt-4 flex flex-col gap-2">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="text-ivory-200 hover:text-gold-300 hover:border-gold-500/30 flex items-center justify-between rounded-lg border border-transparent px-4 py-3 text-base font-semibold transition-all hover:bg-emerald-900/70"
              >
                <span>{link.label[language]}</span>
                <span className="text-gold-500 text-sm">→</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Footer Details in Drawer */}
        <div className="border-gold-500/30 mt-6 space-y-4 border-t pt-6">
          <Button
            variant="gold"
            size="lg"
            className="w-full text-base font-bold"
            onClick={() => {
              onClose();
              const formEl = document.getElementById('register');
              if (formEl) {
                formEl.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            {t('nav.applyNow')}
          </Button>

          <div className="text-ivory-300 space-y-2.5 text-xs sm:text-sm">
            <a
              href="tel:+918495914414"
              className="hover:text-gold-300 flex items-center gap-2 transition-colors"
            >
              <Phone className="text-gold-400 h-4 w-4 shrink-0" />
              <span>{t('top.phone1')}</span>
            </a>
            <a
              href="mailto:jamiyaqasimululoom01@gmail.com"
              className="hover:text-gold-300 flex items-center gap-2 break-all transition-colors"
            >
              <Mail className="text-gold-400 h-4 w-4 shrink-0" />
              <span>jamiyaqasimululoom01@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
