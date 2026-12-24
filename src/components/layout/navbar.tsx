'use client';

import { Menu } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

import { LanguageSwitcher } from '@/components/shared/language-switcher';
import { Button } from '@/components/ui/button';
import { navigationLinks } from '@/data/navigation.data';
import { useTranslation } from '@/i18n/use-translation';

import { MobileDrawer } from './mobile-drawer';

export const Navbar: React.FC = () => {
  const { t, language } = useTranslation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {/* Main Sticky Navigation - Darkened Prestigious Dark Green with Generous Height */}
      <header className="border-gold-500/30 sticky top-0 z-40 border-b bg-[#021d15]/98 shadow-xl backdrop-blur-md">
        <div className="mx-auto w-full px-2 sm:px-6 lg:px-5 xl:max-w-[1380px] xl:px-8 2xl:max-w-[1460px] 2xl:px-10">
          <div className="flex min-h-[5.75rem] items-center justify-between py-3.5 max-sm:gap-1 sm:min-h-[6.5rem] sm:py-4 lg:min-h-[7rem]">
            {/* Logo and Academy Title */}
            <Link
              href="#home"
              className="group flex items-center gap-1.5 max-sm:min-w-0 sm:shrink-0 sm:gap-3.5 xl:gap-4.5"
            >
              <div className="from-gold-500 border-gold-400/80 relative h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 bg-gradient-to-tr to-emerald-950 p-0.5 shadow-md transition-transform group-hover:scale-105 sm:h-15 sm:w-15 xl:h-16 xl:w-16">
                <Image
                  src="/images/logo.png"
                  alt="Jamia Qasimul Uloom Seal"
                  width={64}
                  height={64}
                  className="h-full w-full rounded-full bg-white/95 object-contain"
                  priority
                />
              </div>

              <div className="flex flex-col justify-center max-sm:min-w-0 max-sm:[&>span]:truncate">
                <span className="font-serif-title text-ivory-100 group-hover:text-gold-300 text-[clamp(0.75rem,4vw,1rem)] font-bold tracking-tight whitespace-nowrap transition-colors sm:text-lg xl:text-xl 2xl:text-2xl">
                  {t('brand.name')}
                </span>
                <span className="text-gold-300/90 text-[clamp(0.5625rem,2.8vw,0.6875rem)] font-medium whitespace-nowrap sm:text-xs sm:tracking-wide xl:text-sm">
                  {t('brand.subtitle')}
                </span>
                <span className="font-urdu text-gold-400 text-[11px] leading-tight font-bold whitespace-nowrap sm:text-xs xl:text-sm 2xl:text-base">
                  جامعہ قاسم العلوم
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="text-ivory-200 hidden shrink-0 items-center gap-2.5 text-xs font-semibold lg:flex xl:gap-5 xl:text-sm 2xl:gap-7 2xl:text-base">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-gold-300 after:bg-gold-400 relative py-1.5 whitespace-nowrap transition-colors after:absolute after:start-0 after:bottom-0 after:h-0.5 after:w-0 after:transition-all hover:after:w-full"
                >
                  {link.label[language]}
                </Link>
              ))}
            </nav>

            {/* Language Switcher & CTA */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-3 xl:gap-4.5">
              <LanguageSwitcher />

              <div className="hidden shrink-0 sm:block">
                <Button
                  variant="gold"
                  size="md"
                  onClick={() => {
                    const formEl = document.getElementById('register');
                    if (formEl) {
                      formEl.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="shrink-0 px-3.5 py-2 text-xs font-bold whitespace-nowrap shadow-md sm:px-4.5 sm:text-sm xl:px-6 xl:text-base"
                >
                  {t('nav.applyNow')}
                </Button>
              </div>

              {/* Mobile Menu Hamburger */}
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="text-ivory-100 hover:text-gold-300 border-gold-500/30 cursor-pointer rounded-md border p-1.5 transition-colors hover:bg-emerald-950/60 sm:p-2 lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
};
