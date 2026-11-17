'use client';

import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import Image from 'next/image';
import React, { useState } from 'react';

import { Button } from '@/components/ui/button';
import { coursesData } from '@/data/courses.data';
import { useTranslation } from '@/i18n/use-translation';
import { AdmissionFormData } from '@/types/admission.types';

const getTodayDDMMYYYY = (): string => {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const year = today.getFullYear();
  return `${day}/${month}/${year}`;
};

const initialFormData: AdmissionFormData = {
  fullNameEn: '',
  fullNameUr: '',
  dateOfBirth: '',
  age: '',
  gender: 'male',
  nationality: 'Indian',
  idNumber: '',
  photoFile: null,

  fatherName: '',
  motherName: '',
  contactNumber: '',
  whatsappNumber: '',
  email: '',
  guardianOccupation: '',
  residentialAddress: '',
  city: 'Bangalore',
  state: 'Karnataka',
  country: 'India',
  postalCode: '',

  academicQualification: '',
  quranProficiency: 'nazira',
  arabicProficiency: 'beginner',
  previousMadrasa: '',

  selectedCourseId: 'alimiyat',
  studyMode: 'campus',
  preferredBatch: 'morning',

  applicantDeclaration: false,
  guardianDeclaration: false,
  signatureName: '',
  applicationDate: getTodayDDMMYYYY(),
};

export const AdmissionFormSection: React.FC = () => {
  const { t, language } = useTranslation();
  const [formData, setFormData] = useState<AdmissionFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [dobDay, setDobDay] = useState('');
  const [dobMonth, setDobMonth] = useState('');
  const [dobYear, setDobYear] = useState('');

  const handleDobChange = (day: string, month: string, year: string) => {
    setDobDay(day);
    setDobMonth(month);
    setDobYear(year);
    if (day && month && year) {
      const formatted = `${day}/${month}/${year}`;
      const birthYear = parseInt(year, 10);
      const calculatedAge = String(new Date().getFullYear() - birthYear);
      setFormData((prev) => ({
        ...prev,
        dateOfBirth: formatted,
        age: prev.age || (parseInt(calculatedAge, 10) > 0 ? calculatedAge : prev.age),
      }));
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, photoFile: e.target.files![0] }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Basic Validation
    if (!formData.fullNameEn.trim()) {
      setErrorMessage(
        language === 'ur'
          ? 'براہِ کرم انگریزی میں مکمل نام درج کریں۔'
          : 'Please enter the student’s full name in English.',
      );
      return;
    }
    if (!formData.dateOfBirth) {
      setErrorMessage(
        language === 'ur'
          ? 'براہِ کرم تاریخِ پیدائش (دن، مہینہ، سال) منتخب فرمائیں۔'
          : 'Please select student’s date of birth (Day, Month, Year).',
      );
      return;
    }
    if (!formData.contactNumber.trim() || !formData.whatsappNumber.trim()) {
      setErrorMessage(
        language === 'ur'
          ? 'براہِ کرم رابطہ اور واٹس ایپ نمبر درج کریں۔'
          : 'Please provide active calling and WhatsApp numbers.',
      );
      return;
    }
    if (!formData.applicantDeclaration) {
      setErrorMessage(
        language === 'ur'
          ? 'براہِ کرم اقرار نامے کو قبول فرمائیں۔'
          : 'Please accept the applicant declaration.',
      );
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section id="register" className="bg-ivory-100 border-ivory-300 relative border-b py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Form Outer Architectural Card */}
        <div className="border-ivory-300 relative overflow-hidden rounded-3xl border-2 bg-white shadow-xl">
          {/* Header Banner */}
          <div className="text-ivory-100 border-gold-500/50 relative border-b-2 bg-emerald-950 p-8 text-center sm:p-12">
            <div className="from-gold-500 border-gold-400 mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full border-2 bg-gradient-to-tr to-emerald-900 p-1 shadow-md">
              <Image
                src="/images/logo.png"
                alt="Jamia Qasimul Uloom Seal"
                width={80}
                height={80}
                className="h-full w-full rounded-full bg-white object-contain"
              />
            </div>

            <span className="border-gold-500/40 text-gold-300 mb-2 inline-block rounded-full border bg-emerald-900 px-4 py-1 text-xs font-bold tracking-wider uppercase sm:text-sm">
              {t('form.badge')}
            </span>

            <h2 className="font-serif-title text-ivory-100 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              {t('form.title')}
            </h2>
            <p className="font-urdu text-gold-400 mt-2 text-sm font-bold sm:text-base">
              جامعہ قاسم العلوم اسلامک ایجوکیشن اکیڈمی بنگلور
            </p>
            <p className="text-ivory-300 mx-auto mt-2 max-w-xl text-sm sm:text-base">
              {t('form.subtitle')}
            </p>
          </div>

          {/* Submission Success State */}
          {isSubmitted ? (
            <div className="space-y-6 p-8 text-center sm:p-16">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h3 className="font-serif-title text-2xl font-bold text-emerald-950">
                {language === 'ur'
                  ? 'درخواست کامیابی سے موصول ہو گئی ہے'
                  : 'Application Submitted Successfully!'}
              </h3>
              <p className="text-charcoal-700 mx-auto max-w-lg text-sm leading-relaxed sm:text-base">
                {t('form.success')}
              </p>
              <div className="pt-4">
                <Button
                  variant="primary"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData(initialFormData);
                  }}
                >
                  {language === 'ur' ? 'دوسرا فارم جمع کروائیں' : 'Submit Another Application'}
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-12 p-6 sm:p-10 lg:p-12">
              {/* Error Notice if any */}
              {errorMessage && (
                <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                  <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Part 1: Student Information */}
              <fieldset className="space-y-6">
                <legend className="font-serif-title border-gold-500/30 w-full border-b pb-2 text-xl font-bold text-emerald-950 sm:text-2xl">
                  {t('form.step1')}
                </legend>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.fullNameEn')}
                    </label>
                    <input
                      type="text"
                      name="fullNameEn"
                      required
                      value={formData.fullNameEn}
                      onChange={handleChange}
                      placeholder="e.g. Muhammad Abdullah"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 font-urdu mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.fullNameUr')}
                    </label>
                    <input
                      type="text"
                      name="fullNameUr"
                      value={formData.fullNameUr}
                      onChange={handleChange}
                      placeholder="مثال: محمد عبد اللہ"
                      className="border-ivory-300 font-urdu w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.dob')} (Day / Month / Year) *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <select
                        required
                        value={dobDay}
                        onChange={(e) => handleDobChange(e.target.value, dobMonth, dobYear)}
                        className="border-ivory-300 w-full cursor-pointer rounded-lg border bg-[#FDFCFA] px-3 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                      >
                        <option value="">Day (DD)</option>
                        {Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0')).map(
                          (d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ),
                        )}
                      </select>

                      <select
                        required
                        value={dobMonth}
                        onChange={(e) => handleDobChange(dobDay, e.target.value, dobYear)}
                        className="border-ivory-300 w-full cursor-pointer rounded-lg border bg-[#FDFCFA] px-3 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                      >
                        <option value="">Month (MM)</option>
                        {[
                          { val: '01', label: '01 - Jan' },
                          { val: '02', label: '02 - Feb' },
                          { val: '03', label: '03 - Mar' },
                          { val: '04', label: '04 - Apr' },
                          { val: '05', label: '05 - May' },
                          { val: '06', label: '06 - Jun' },
                          { val: '07', label: '07 - Jul' },
                          { val: '08', label: '08 - Aug' },
                          { val: '09', label: '09 - Sep' },
                          { val: '10', label: '10 - Oct' },
                          { val: '11', label: '11 - Nov' },
                          { val: '12', label: '12 - Dec' },
                        ].map((m) => (
                          <option key={m.val} value={m.val}>
                            {m.label}
                          </option>
                        ))}
                      </select>

                      <select
                        required
                        value={dobYear}
                        onChange={(e) => handleDobChange(dobDay, dobMonth, e.target.value)}
                        className="border-ivory-300 w-full cursor-pointer rounded-lg border bg-[#FDFCFA] px-3 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                      >
                        <option value="">Year (YYYY)</option>
                        {Array.from({ length: 70 }, (_, i) => String(2026 - i)).map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.age')}
                    </label>
                    <input
                      type="number"
                      name="age"
                      required
                      min="5"
                      max="75"
                      value={formData.age}
                      onChange={handleChange}
                      placeholder="Age in completed years"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.gender')}
                    </label>
                    <div className="flex items-center gap-6 pt-1">
                      <label className="text-charcoal-800 inline-flex cursor-pointer items-center gap-2 text-sm">
                        <input
                          type="radio"
                          name="gender"
                          value="male"
                          checked={formData.gender === 'male'}
                          onChange={handleChange}
                          className="h-4 w-4 text-emerald-900 accent-emerald-900"
                        />
                        <span>{t('form.gender.male')}</span>
                      </label>
                      <label className="text-charcoal-800 inline-flex cursor-pointer items-center gap-2 text-sm">
                        <input
                          type="radio"
                          name="gender"
                          value="female"
                          checked={formData.gender === 'female'}
                          onChange={handleChange}
                          className="h-4 w-4 text-emerald-900 accent-emerald-900"
                        />
                        <span>{t('form.gender.female')}</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.nationality')}
                    </label>
                    <input
                      type="text"
                      name="nationality"
                      required
                      value={formData.nationality}
                      onChange={handleChange}
                      placeholder="e.g. Indian"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.idNumber')}
                    </label>
                    <input
                      type="text"
                      name="idNumber"
                      required
                      value={formData.idNumber}
                      onChange={handleChange}
                      placeholder="Aadhaar / National ID / Passport No."
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.photo')}
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="text-charcoal-600 w-full cursor-pointer text-xs file:mr-4 file:rounded-lg file:border-0 file:bg-emerald-900/10 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-emerald-900 hover:file:bg-emerald-900/20"
                      />
                    </div>
                  </div>
                </div>
              </fieldset>

              {/* Part 2: Guardian & Contact Details */}
              <fieldset className="space-y-6">
                <legend className="font-serif-title border-gold-500/30 w-full border-b pb-2 text-xl font-bold text-emerald-950 sm:text-2xl">
                  {t('form.step2')}
                </legend>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.fatherName')}
                    </label>
                    <input
                      type="text"
                      name="fatherName"
                      required
                      value={formData.fatherName}
                      onChange={handleChange}
                      placeholder="Father's Full Name"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.motherName')}
                    </label>
                    <input
                      type="text"
                      name="motherName"
                      required
                      value={formData.motherName}
                      onChange={handleChange}
                      placeholder="Mother's Name"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.phone')}
                    </label>
                    <input
                      type="tel"
                      name="contactNumber"
                      required
                      value={formData.contactNumber}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.whatsapp')}
                    </label>
                    <input
                      type="tel"
                      name="whatsappNumber"
                      required
                      value={formData.whatsappNumber}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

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
                      placeholder="student@example.com"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.guardianOccupation')}
                    </label>
                    <input
                      type="text"
                      name="guardianOccupation"
                      value={formData.guardianOccupation}
                      onChange={handleChange}
                      placeholder="Business / Service / Teacher"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.address')}
                    </label>
                    <textarea
                      name="residentialAddress"
                      rows={2}
                      required
                      value={formData.residentialAddress}
                      onChange={handleChange}
                      placeholder="House / Street, Landmark, Area"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.city')}
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="City"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.state')}
                    </label>
                    <input
                      type="text"
                      name="state"
                      required
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="State"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.country')}
                    </label>
                    <input
                      type="text"
                      name="country"
                      required
                      value={formData.country}
                      onChange={handleChange}
                      placeholder="Country"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.postalCode')}
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      required
                      value={formData.postalCode}
                      onChange={handleChange}
                      placeholder="PIN / Postal Code"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>
                </div>
              </fieldset>

              {/* Part 3: Educational Background & Islamic Proficiency */}
              <fieldset className="space-y-6">
                <legend className="font-serif-title border-gold-500/30 w-full border-b pb-2 text-xl font-bold text-emerald-950 sm:text-2xl">
                  {t('form.step3')}
                </legend>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.academicQualification')}
                    </label>
                    <input
                      type="text"
                      name="academicQualification"
                      required
                      value={formData.academicQualification}
                      onChange={handleChange}
                      placeholder="e.g. 10th / 12th Standard / Graduate"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.previousMadrasa')}
                    </label>
                    <input
                      type="text"
                      name="previousMadrasa"
                      value={formData.previousMadrasa}
                      onChange={handleChange}
                      placeholder="Name of previous Islamic school (if any)"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.quranLevel')}
                    </label>
                    <select
                      name="quranProficiency"
                      value={formData.quranProficiency}
                      onChange={handleChange}
                      className="border-ivory-300 w-full cursor-pointer rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    >
                      <option value="none">{t('form.quran.none')}</option>
                      <option value="nazira">{t('form.quran.nazira')}</option>
                      <option value="tajweed">{t('form.quran.tajweed')}</option>
                      <option value="hifz">{t('form.quran.hifz')}</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.arabicLevel')}
                    </label>
                    <select
                      name="arabicProficiency"
                      value={formData.arabicProficiency}
                      onChange={handleChange}
                      className="border-ivory-300 w-full cursor-pointer rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    >
                      <option value="beginner">{t('form.arabic.beginner')}</option>
                      <option value="intermediate">{t('form.arabic.intermediate')}</option>
                      <option value="advanced">{t('form.arabic.advanced')}</option>
                    </select>
                  </div>
                </div>
              </fieldset>

              {/* Part 4: Program Selection & Study Mode */}
              <fieldset className="space-y-6">
                <legend className="font-serif-title border-gold-500/30 w-full border-b pb-2 text-xl font-bold text-emerald-950 sm:text-2xl">
                  {t('form.step4')}
                </legend>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div className="sm:col-span-3">
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.selectCourse')}
                    </label>
                    <select
                      id="selectedCourseId"
                      name="selectedCourseId"
                      value={formData.selectedCourseId}
                      onChange={handleChange}
                      className="border-ivory-300 w-full cursor-pointer rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm font-semibold text-emerald-950 transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    >
                      {coursesData.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.title[language]} ({course.duration[language]})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.studyMode')}
                    </label>
                    <select
                      name="studyMode"
                      value={formData.studyMode}
                      onChange={handleChange}
                      className="border-ivory-300 w-full cursor-pointer rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    >
                      <option value="campus">{t('form.mode.campus')}</option>
                      <option value="online">{t('form.mode.online')}</option>
                      <option value="flexible">{t('form.mode.flexible')}</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.batch')}
                    </label>
                    <select
                      name="preferredBatch"
                      value={formData.preferredBatch}
                      onChange={handleChange}
                      className="border-ivory-300 w-full cursor-pointer rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    >
                      <option value="morning">{t('form.batch.morning')}</option>
                      <option value="evening">{t('form.batch.evening')}</option>
                      <option value="weekend">{t('form.batch.weekend')}</option>
                    </select>
                  </div>
                </div>
              </fieldset>

              {/* Part 5: Declaration & Consent */}
              <fieldset className="space-y-6 pt-2">
                <legend className="font-serif-title border-gold-500/30 w-full border-b pb-2 text-xl font-bold text-emerald-950 sm:text-2xl">
                  {t('form.step5')}
                </legend>

                <div className="bg-ivory-50 border-ivory-300 space-y-3 rounded-xl border p-4">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      name="applicantDeclaration"
                      required
                      checked={formData.applicantDeclaration}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 shrink-0 rounded accent-emerald-900"
                    />
                    <span className="text-charcoal-700 text-sm leading-relaxed sm:text-base">
                      {t('form.pledge')}
                    </span>
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      {t('form.signatureName')}
                    </label>
                    <input
                      type="text"
                      name="signatureName"
                      required
                      value={formData.signatureName}
                      onChange={handleChange}
                      placeholder="Type full legal name as digital signature"
                      className="border-ivory-300 w-full rounded-lg border bg-[#FDFCFA] px-4 py-3 text-sm transition-all focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800 focus:outline-none sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="text-charcoal-800 mb-2 block text-sm font-semibold sm:text-base">
                      Date (Day / Month / Year)
                    </label>
                    <input
                      type="text"
                      name="applicationDate"
                      readOnly
                      value={formData.applicationDate}
                      className="border-ivory-300 bg-ivory-100 text-charcoal-800 w-full rounded-lg border px-4 py-3 text-sm font-bold sm:text-base"
                    />
                  </div>
                </div>
              </fieldset>

              {/* Submit Button */}
              <div className="border-ivory-300 flex justify-center border-t pt-8">
                <Button
                  type="submit"
                  variant="gold"
                  size="lg"
                  disabled={isSubmitting}
                  className="shadow-gold-500/20 w-full min-w-[320px] py-4 text-base font-bold shadow-xl sm:w-auto sm:text-lg"
                >
                  <Send className="h-5 w-5 text-emerald-950" />
                  <span>{isSubmitting ? t('form.submitting') : t('form.submit')}</span>
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
