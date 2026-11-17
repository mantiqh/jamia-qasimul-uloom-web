import { LocalizedString } from '@/types/i18n.types';

export interface FAQItem {
  id: string;
  question: LocalizedString;
  answer: LocalizedString;
  category?: string;
}

export const faqsData: FAQItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'What are the prerequisite qualifications to join the Alimiyat course?',
      ur: 'عالمیت (درسِ نظامی) کورس میں داخلے کے لیے کیا شرائط اور قابلیت درکار ہے؟',
    },
    answer: {
      en: 'Applicants should have completed high school (or equivalent secondary schooling) and possess a sincere commitment to sacred knowledge. Fluent Quranic reading (Nazira) is expected. Sincere applicants who need foundational Arabic or Tajweed are placed into an accelerated preparatory foundation semester.',
      ur: 'طالب علم کے پاس میٹرک یا ثانوی اسکول کی تعلیم ہونی چاہیے اور قرآن کریم ناظرہ روانی سے پڑھنا جانتا ہو۔ جن طلبہ کو عربی زبان یا تجوید کی بنیادی کمی ہو، انہیں تدریسی سال کے آغاز میں ایک وضاحتی ابتدائی سہ ماہی کورس مکمل کرایا جاتا ہے۔',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'Are classes available online for working professionals and international learners?',
      ur: 'کیا ملازمت پیشہ افراد اور بیرونِ ملک کے طلبہ کے لیے آن لائن کلاسز دستیاب ہیں؟',
    },
    answer: {
      en: 'Yes. Alhamdulillah, all our modular diplomas (Tafseer, Tajweed, Dars-e-Hadith, Dars-e-Aqeedah, and Dars-e-Qur’an) and part-time tracks are fully accessible online worldwide via live Zoom lectures, interactive Q&A portals, and recorded revisions for different timezones.',
      ur: 'جی ہاں، الحمد للہ! تفسیر، تجوید، حدیث، عقیدہ اور درسِ قرآن کے تمام کورسز لائیو انٹرایکٹو پورٹل پر دستیاب ہیں۔ دنیا بھر کے مختلف ٹائم زونز اور ملازمت پیشہ حضرات کے لیے شام اور اختتامِ ہفتہ کے اوقات میں خصوصی سہولت رکھی گئی ہے۔',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'What kind of Sanad / Certification is awarded upon graduation?',
      ur: 'کورس کی تکمیل پر کس قسم کی سند یا ڈگری جاری کی جاتی ہے؟',
    },
    answer: {
      en: 'Graduates of the full Alimiyat program receive the classical traditional Sanad and Shahadah with unbroken chains of transmission connected through our senior scholars. Diploma and modular course students receive verified Completion Certificates detailing the syllabus and contact hours.',
      ur: 'مکمل عالمیت کورس مکمل کرنے والے فارغین کو اساتذہ کے توسط سے رسول اللہ ﷺ تک متصل اسناد اور باضابطہ سندِ فراغت دی جاتی ہے۔ دیگر مختصر ڈپلوما اور کورسز کے طلبہ کو جامعہ کا باضابطہ تصدیق شدہ سرٹیفکیٹ دیا جاتا ہے۔',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'What is the fee policy, and are scholarships available for deserving students?',
      ur: 'فیس کا کیا نظام ہے، اور کیا مستحق و نادار طلبہ کے لیے اسکالرشپ یا وظائف موجود ہیں؟',
    },
    answer: {
      en: 'Jamia Qasimul Uloom operates on an educational and charitable model. While nominal operational maintenance contributions are suggested for those who can afford them, 100% full scholarships covering tuition, books, and campus boarding are provided for deserving and needy students without exception.',
      ur: 'جامعہ قاسم العلوم ایک دینی و فلاحی ادارہ ہے۔ مالی استطاعت رکھنے والے حضرات سے معمولی تعلیمی تعاون لیا جاتا ہے، جبکہ مستحق، نادار اور یتیم طلبہ کے لیے تعلیم، کتب، اور طعام و قیام کی تمام سہولیات مکمل طور پر بلا معاوضہ فراہم کی جاتی ہیں۔',
    },
  },
  {
    id: 'faq-5',
    question: {
      en: 'What practical skills are taught in the 6-Month Imamat Training Course?',
      ur: '۶ ماہ کے ائمہ کورس میں کن عملی امور کی تربیت دی جاتی ہے؟',
    },
    answer: {
      en: 'The course focuses on practical excellence: accurate Tajweed and vocal delivery for Salah, detailed jurisprudence of prayer and purification, mock Friday Khutbahs in Arabic and regional languages, hands-on funeral and Janazah procedures, Nikah solemnization, and empathetic community leadership.',
      ur: 'اس کورس میں نماز و طہارت کے تمام فقہی احکام، لحن اور تلفظ کی درستی، جمعہ اور عیدین کے خطبات تیار کرنے اور بولنے کی عملی مشق، غسلِ میت و نمازِ جنازہ کا پریکٹیکل، نکاح پڑھانے کے ضوابط، اور نمازیوں سے حسنِ سلوک کی جامع تربیت دی جاتی ہے۔',
    },
  },
  {
    id: 'faq-6',
    question: {
      en: 'How can I enroll, and what is the admission timeline?',
      ur: 'داخلہ لینے کا طریقہ کیا ہے اور تعلیمی سال کب سے شروع ہوتا ہے؟',
    },
    answer: {
      en: 'You can submit the online application form directly on this website. Our admissions committee reviews applications within 3–5 working days, followed by a short online or campus interview. Formal sessions commence in Shawwal / July, with admissions remaining open on a rolling basis for modular programs.',
      ur: 'آپ اسی ویب سائٹ کے نیچے موجود آن لائن داخلہ فارم کے ذریعے اپنی درخواست جمع کرا سکتے ہیں۔ درخواست موصول ہونے کے ۳ سے ۵ دن کے اندر جائزہ لے کر انٹرویو کا وقت دیا جاتا ہے۔ باضابطہ تعلیمی سال شوال المکرم سے شروع ہوتا ہے جبکہ آن لائن ڈپلومہ کورسز کے داخلے سال بھر جاری رہتے ہیں۔',
    },
  },
];
