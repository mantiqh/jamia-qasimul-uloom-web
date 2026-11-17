import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { AboutSection } from '@/components/sections/about/about-section';
import { AdmissionFormSection } from '@/components/sections/admission/admission-form-section';
import { AdmissionProcessSection } from '@/components/sections/admission/admission-process-section';
import { ContactSection } from '@/components/sections/contact/contact-section';
import { CoursesSection } from '@/components/sections/courses/courses-section';
import { FaqSection } from '@/components/sections/faq/faq-section';
import { HeroSection } from '@/components/sections/hero/hero-section';
import { LearningModesSection } from '@/components/sections/learning/learning-modes-section';
import { PhilosophyJourneySection } from '@/components/sections/philosophy/philosophy-journey-section';

export default function Home() {
  return (
    <div className="bg-ivory-100 text-charcoal-800 flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <PhilosophyJourneySection />
        <CoursesSection />
        <LearningModesSection />
        <AdmissionProcessSection />
        <AdmissionFormSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
