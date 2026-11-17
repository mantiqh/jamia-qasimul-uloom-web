import './globals.css';

import type { Metadata } from 'next';

import { I18nProvider } from '@/i18n/i18n-context';

export const metadata: Metadata = {
  title: 'Jamia Qasimul Uloom | Islamic Education Academy Bangalore',
  description:
    'Jamia Qasimul Uloom Islamic Education Academy Bangalore. Accredited classical Dars-e-Nizami, Qur’an Tajweed, Tafseer, Hadith, Aqeedah, and Imamat Training on campus & online worldwide.',
  icons: {
    icon: '/images/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className="scroll-smooth">
      <body className="bg-ivory-100 text-charcoal-800 antialiased">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
