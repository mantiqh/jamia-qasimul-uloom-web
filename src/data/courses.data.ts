import { Course } from '@/types/course.types';

export const coursesData: Course[] = [
  {
    id: 'alimiyat',
    code: 'ALIM-01',
    title: {
      en: 'Alimiyat – Dars-e-Nizami',
      ur: 'عالمیت - درسِ نظامی',
    },
    arabicTitle: 'العالمية في العلوم الإسلامية',
    category: {
      en: 'Classical Seminary Track',
      ur: 'جامع نصابِ درسِ نظامی',
    },
    duration: {
      en: '4 to 6 Years',
      ur: '۴ تا ۶ سال',
    },
    eligibility: {
      en: 'Matric / High School or Equivalent',
      ur: 'میٹرک / ہائی اسکول یا مساوی استعداد',
    },
    mode: {
      en: 'Campus & Online',
      ur: 'کیمپس اور آن لائن',
    },
    badge: {
      en: 'Flagship Sanad Program',
      ur: 'جامعہ کا بنیادی سند یافتہ پروگرام',
    },
    description: {
      en: 'An extensive classical curriculum covering Arabic grammar (Sarf & Nahw), Islamic jurisprudence (Fiqh & Usul al-Fiqh), Logic (Mantiq), Qur’anic Exegesis (Tafseer), and Prophetic Traditions (Sihah Sitta Hadith sciences) with authentic Sanad certification.',
      ur: 'عربی صرف و نحو، فقہ و اصولِ فقہ، منطق و بلاغت، تفسیر اور صحاحِ ستہ کی حدیثی اسناد پر مشتمل جامع نصابِ درسِ نظامی۔ مستند علمائے کرام کی زیرِ سرپرستی باضابطہ سندِ فراغت۔',
    },
    syllabusHighlights: {
      en: [
        'Arabic Morphology & Syntax (Ilm al-Sarf & Ilm al-Nahw)',
        'Hanafi Jurisprudence (Qudoori, Hidaya, Usul al-Shashi)',
        'Qur’anic Commentary & Usul al-Tafseer (Jalalayn & Baidawi)',
        'Hadith Sciences & Sihah Sitta (Bukhari, Muslim, Tirmidhi)',
        'Islamic History, Logic, Balaghah, and Classical Creed',
      ],
      ur: [
        'عربی صرف و نحو کی مکمل کتب اور مشق',
        'فقہ حنفی و اصولِ فقہ (قدوری، ہدایہ، اصول الشاشی)',
        'تفسیر و اصولِ تفسیر (جلالین، بیضاوی)',
        'کتبِ صحاح ستہ (بخاری شریف، مسلم شریف، ترمذی)',
        'علمِ کلام، منطق، بلاغت اور اسلامی تاریخ',
      ],
    },
    features: {
      en: [
        'Traditional Sanad upon graduation',
        'Direct teacher-to-student transmission',
        'Boarding & Day-Scholar available',
      ],
      ur: [
        'فراغت پر باضابطہ متصل سند',
        'اساتذہ کی براہِ راست نگرانی',
        'رہائشی اور غیر رہائشی دونوں سہولیات',
      ],
    },
  },
  {
    id: 'tajweed',
    code: 'TAJ-02',
    title: {
      en: "Qur'an Tajweed & Hifz",
      ur: 'قرآن تجوید و حفظ',
    },
    arabicTitle: 'تجويد القرآن الكريم وحفظه',
    category: {
      en: 'Foundational Qur’anic Sciences',
      ur: 'بنیادی قرآنی علوم',
    },
    duration: {
      en: '1 to 2 Years / Flexible',
      ur: '۱ تا ۲ سال / حسبِ سہولت',
    },
    eligibility: {
      en: 'Open to All Ages (Children & Adults)',
      ur: 'تمام عمر کے طلبہ و طالبات کے لیے',
    },
    mode: {
      en: 'Campus & One-on-One Online',
      ur: 'کیمپس اور انفرادی آن لائن',
    },
    badge: {
      en: 'Essential Foundation',
      ur: 'ہر مسلمان کے لیے ضروری',
    },
    description: {
      en: 'Mastering pristine recitation of the Holy Qur’an with precise articulation points (Makharij), phonetic rules (Sifat), and classical rules of Waqf and Ibtida. Includes complete Nazira and personalized Hifz tracks.',
      ur: 'مخارج اور صفات کی صحت کے ساتھ کلامِ الٰہی کی تلاوت کی مشق۔ نون ساکن، مدات، وقف اور ابتدا کے قواعد کی عملی تدریس کے ساتھ ناظرہ اور حفظِ قرآن کی انفرادی کلاسز۔',
    },
    syllabusHighlights: {
      en: [
        'Accurate Makharij (Articulation points of Arabic letters)',
        'Rules of Nun Sakin, Meem Sakin, Madd, and Qalqalah',
        'Practical recitation drills with Hafiz and Qari mentors',
        'Memorization of daily Masnoon Duas and Juz Amma',
        'Full Holy Qur’an Memorization track (Optional Hifz)',
      ],
      ur: [
        'حروف کے درست مخارج اور صفات کی تفصیلی مشق',
        'نون ساکن، میم ساکن، مد اور قلقلہ کے قواعد',
        'ماہر قراء کی نگرانی میں روزانہ تلاوت کی جانچ',
        'مسنون دعائیں اور آخری پاروں کا حفظ',
        'مکمل قرآن پاک کے حفظ کا باضابطہ شعبہ',
      ],
    },
    features: {
      en: [
        'Daily recitation feedback',
        'Certified Qari instructors',
        'Flexible morning & evening slots',
      ],
      ur: ['روزانہ انفرادی تلاوت کی تصحیح', 'سند یافتہ قراء کرام', 'صبح و شام کے لچکدار اوقات'],
    },
  },
  {
    id: 'tafseer',
    code: 'TAF-03',
    title: {
      en: "Qur'an Tafseer",
      ur: 'قرآن تفسیر',
    },
    arabicTitle: 'تفسير القرآن العظيم',
    category: {
      en: 'Advanced Qur’anic Studies',
      ur: 'قرآنی بصیرت و فہم',
    },
    duration: {
      en: '2 Years (Modular)',
      ur: '۲ سال (مفصل)',
    },
    eligibility: {
      en: 'Basic Arabic understanding or English proficiency',
      ur: 'بنیادی دینی شدبد یا عصری تعلیم',
    },
    mode: {
      en: 'Campus & Interactive Live Online',
      ur: 'کیمپس اور لائیو آن لائن',
    },
    badge: {
      en: 'Intellectual & Spiritual Awakening',
      ur: 'روحانی و فکری تربیت',
    },
    description: {
      en: 'In-depth analytical exegesis of the Holy Qur’an. Unpack historical contexts of revelation (Asbab al-Nuzul), linguistic nuances, thematic lessons, legal rulings (Ayat al-Ahkam), and practical relevance for our times.',
      ur: 'قرآنِ مجید کی آیات کے اسبابِ نزول، شانِ رسالت، احکامِ شرعیہ، لغوی لطائف اور دورِ حاضر میں ان کے عملی اطلاق کی تفصیلی تدریس۔ مستند مفسرین کی کتب کی روشنی میں۔',
    },
    syllabusHighlights: {
      en: [
        'Principles of Exegesis (Usul al-Tafseer)',
        'Historical Context of Revelation (Asbab al-Nuzul)',
        'Detailed commentary of foundational Surahs (Al-Baqarah to An-Nas)',
        'Rebuttal of modern ideological misconceptions',
        'Practical spiritual reflections (Tadabbur wa Tazkiyah)',
      ],
      ur: [
        'اصولِ تفسیر اور فہمِ قرآن کے قواعد',
        'آیات کا تاریخی پس منظر اور اسبابِ نزول',
        'منتخب سورتوں کی جامع اور تفصیلی تفسیر',
        'جدید شبہات کے تسلی بخش علمی جوابات',
        'تدبر فی القرآن اور عملی زندگی میں تزکیہ',
      ],
    },
    features: {
      en: [
        'Interactive Q&A each session',
        'Recorded lectures for revision',
        'Comprehensive study notes',
      ],
      ur: [
        'ہر نشست کے بعد سوال و جواب',
        'دوبارہ سننے کے لیے ریکارڈنگز',
        'جامع تعلیمی نوٹس کی فراہمی',
      ],
    },
  },
  {
    id: 'dars-e-quran',
    code: 'DQ-04',
    title: {
      en: "Dars-e-Qur'an",
      ur: 'درسِ قرآن',
    },
    arabicTitle: 'دروس القرآن الكريم وتدبره',
    category: {
      en: 'General Community Program',
      ur: 'عوامی و دعوتی شعبہ',
    },
    duration: {
      en: '1 Year (Ongoing)',
      ur: '۱ سال (مسلسل)',
    },
    eligibility: {
      en: 'Open to All Seekers of Truth',
      ur: 'ہر مسلمان مرد و عورت کے لیے عام',
    },
    mode: {
      en: 'Weekend & Evening Online / Campus',
      ur: 'ہفتہ وار / شام کے اوقات',
    },
    badge: {
      en: 'Community Upliftment',
      ur: 'عوامی بیداری',
    },
    description: {
      en: 'Accessible, soul-enriching expositions of the Holy Qur’an delivered in everyday vernacular. Tailored for working professionals, parents, and youth who wish to understand the divine message and apply it in their modern lives.',
      ur: 'آسان اور عام فہم انداز میں قرآن کریم کا درس۔ روزمرہ زندگی کے مسائل، خاندانی نظام، کسبِ حلال، اور روحانی سکون کے لیے قرآنی ہدایات کا خلاصہ۔',
    },
    syllabusHighlights: {
      en: [
        'Paraphrased translation and central themes of each Juz',
        'Core moral guidance and stories of the Prophets',
        'Islamic family ethics, business ethics, and social etiquette',
        'Practical roadmap for spiritual steadfastness',
      ],
      ur: [
        'ہر پارے کے مضامین اور آسان خلاصہ',
        'انبیائے کرام کے سبق آموز واقعات اور عبرتیں',
        'عائلی زندگی، تجارت اور معاشرتی حقوق و فرائض',
        'دین پر استقامت اور ذکر و عبادت کی ترغیب',
      ],
    },
    features: {
      en: [
        'No prior Arabic requirement',
        'Friendly and interactive format',
        'Family-friendly learning',
      ],
      ur: ['عربی زبان کی پیشگی شرط نہیں', 'آسان اور دل نشین انداز', 'تمام فیملی کے لیے موزوں'],
    },
  },
  {
    id: 'dars-e-hadith',
    code: 'DH-05',
    title: {
      en: 'Dars-e-Hadith',
      ur: 'درسِ حدیث',
    },
    arabicTitle: 'رياض الصالحين ومشكاة المصابيح',
    category: {
      en: 'Prophetic Traditions & Sunnah',
      ur: 'علومِ سنت و احادیث',
    },
    duration: {
      en: '1 Year Diploma',
      ur: '۱ سالہ خصوصی ڈپلومہ',
    },
    eligibility: {
      en: 'Secondary Education or equivalent',
      ur: 'ثانوی تعلیمی قابلیت یا مساوی شوق',
    },
    mode: {
      en: 'Campus & Online',
      ur: 'کیمپس اور آن لائن',
    },
    badge: {
      en: 'Living the Sunnah',
      ur: 'محبت و اتباعِ رسول ﷺ',
    },
    description: {
      en: 'Guided reading and scholarly commentary on classical Hadith selections (Riyad al-Salihin, Mishkat al-Masabih, and Shamail al-Muhammadiyyah). Cultivating sincere love and precise imitation of the Noble Messenger ﷺ.',
      ur: 'ریاض الصالحین، مشکوۃ المصابیح اور شمائلِ ترمذی کے منتخب ابواب کی تدریس۔ اقوال و افعالِ نبوی کی روشنی میں سنت کے مطابق زندگی گزارنے اور اتباعِ رسول ﷺ کے جذبۂ صادق کی آبیاری۔',
    },
    syllabusHighlights: {
      en: [
        'Prophetic character, manners, and daily supplications (Shamail)',
        'Core traditions on sincere intention, worship, and morals',
        'Basic science of Hadith transmission and authentication',
        'Living the Sunnah in professional and familial settings',
      ],
      ur: [
        'شمائلِ نبوی، حلیۂ مبارک، اور رسول اللہ ﷺ کا معمولِ مبارک',
        'اخلاص، عبادات، معاملات اور اخلاق سے متعلق احادیث',
        'اصولِ حدیث اور روایت و درایت کی بنیادی معلومات',
        'معاشرے میں سنت کے عملی نفاذ کی ترغیب',
      ],
    },
    features: {
      en: ['Direct Sanad of recitation', 'Focus on daily implementation', 'Interactive Q&A'],
      ur: ['کتبِ حدیث کی قراءت کی سند', 'عملی زندگی پر خصوصی توجہ', 'مفصل سوال و جواب'],
    },
  },
  {
    id: 'dars-e-aqeedah',
    code: 'AQ-06',
    title: {
      en: 'Dars-e-Aqeedah',
      ur: 'درسِ عقیدہ',
    },
    arabicTitle: 'العقيدة الإسلامية وعلم الكلام',
    category: {
      en: 'Islamic Theology & Creed',
      ur: 'ایمانیات و عقائد',
    },
    duration: {
      en: '6 Months Diploma',
      ur: '۶ ماہ کا ڈپلومہ کورس',
    },
    eligibility: {
      en: 'Open to High School & University Students',
      ur: 'عصری اور دینی طلبہ کے لیے کھلا',
    },
    mode: {
      en: 'Interactive Online & Campus',
      ur: 'آن لائن اور کیمپس',
    },
    badge: {
      en: 'Intellectual Safeguard',
      ur: 'فکری و ایمانی تحفظ',
    },
    description: {
      en: 'Systematic study of the orthodox Islamic creed (Ahl al-Sunnah wal-Jama’ah) based on classical treatises (Aqeedah al-Tahawiyyah, Fiqh al-Akbar). Fortifying the mind against modern philosophical doubts, atheism, and skepticism.',
      ur: 'اہل السنۃ والجماعۃ کے سلفی و خلفی عقائد کا منظم مطالعہ (عقیدہ طحاویہ، فقہ اکبر)۔ جدید ملحدانہ افکار، تشکیک، اور فلسفیانہ شبہات کے مدلل اور عقلی جوابات۔',
    },
    syllabusHighlights: {
      en: [
        'Pillars of Iman: Allah, Angels, Divine Books, Messengers, Akhirah, Qadr',
        'Study of Al-Aqeedah al-Tahawiyyah with contemporary analysis',
        'Responding to modern atheism, materialism, and agnosticism',
        'Clarity on sectarian deviations and balanced orthodoxy',
      ],
      ur: [
        'ارکانِ ایمان: توحید، رسالت، ملائکہ، کتبِ سماوی، قیامت اور تقدیر',
        'عقیدہ طحاویہ کے متون کا آسان اور سلیس مطالعہ',
        'جدید الحاد، مادیت پرستی، اور شکوک کے مسکت جوابات',
        'فرقہ واریت سے اجتناب اور مسلکِ اعتدال کی تفہیم',
      ],
    },
    features: {
      en: [
        'Critical thinking & rational defense',
        'Safe space for intellectual doubts',
        'Certificate of Completion',
      ],
      ur: [
        'عقلی و نقلی استدلال کی تربیت',
        'فکری سوالات کے لیے سازگار ماحول',
        'تکمیل پر باضابطہ سرٹیفکیٹ',
      ],
    },
  },
  {
    id: 'imamat-training',
    code: 'AIM-07',
    title: {
      en: 'Imamat Training (Aima Course)',
      ur: 'ائمه کورس / امامت ٹریننگ',
    },
    arabicTitle: 'دورة تأهيل الأئمة والخطباء',
    category: {
      en: 'Professional Religious Leadership',
      ur: 'قیادتِ مساجد و خطابت',
    },
    duration: {
      en: '6 Months Intensive',
      ur: '۶ ماہ کا جامع تربیتی کورس',
    },
    eligibility: {
      en: 'Huffaz, Alimiyat Students, or Madrasa Graduates',
      ur: 'حفاظِ کرام، طلبۂ درسِ نظامی یا فارغین',
    },
    mode: {
      en: 'Bangalore Campus & Intensive Hybrid',
      ur: 'بنگلور کیمپس و ہائبرڈ',
    },
    badge: {
      en: 'High Community Impact',
      ur: 'ملی ضرورت کا اہم ترین کورس',
    },
    description: {
      en: 'Practical, intensive leadership training for aspiring Imams, Khateebs, and community directors. Combines advanced Tajweed of Salah, comprehensive Masail of Taharah and Prayer, Friday Khutbah delivery drills, Janazah and Nikah conduct, and community counseling.',
      ur: 'مساجد کے ائمہ و خطباء کے لیے خصوصی عملی کورس۔ نماز و طہارت کے فقہی مسائل، جمعہ و عیدین کے خطبات کی تیاری و پیشکش، نکاح و تجہیز و تکفین کی عملی تربیت اور مقتدیوں سے اچھے برتاؤ کا سلیقہ۔',
    },
    syllabusHighlights: {
      en: [
        'Practical Imamat drills and prayer rectification (Sujood as-Sahw, Jama’ah laws)',
        'Preparation and delivery of Friday & Eid sermons (Arabic & Vernacular)',
        'Hands-on execution of Funeral procedures (Ghusl, Kafn, Janazah prayer)',
        'Rules and conduct of Nikah and marital dispute mediation',
        'Mosque management, youth engagement, and public speaking excellence',
      ],
      ur: [
        'امامت کے عملی احکام، سجدۂ سہو اور مقتدیوں کے احکام کی مشق',
        'جمعہ اور عیدین کے باوقار خطبات تیار کرنے اور بولنے کی مشق',
        'تجہیز و تکفین، غسلِ میت اور نمازِ جنازہ کی مکمل عملی ورکشاپ',
        'نکاح کے ارکان، شرائط اور بنیادی معاشرتی کونسلنگ',
        'انتظامِ مسجد، نوجوانوں کی تربیت اور حسنِ اخلاق کی مہارت',
      ],
    },
    features: {
      en: [
        'Live sermon mock presentations',
        'Placement advisory support in Masajid',
        'Authorized Sanad of Imamat',
      ],
      ur: [
        'اساتذہ کے سامنے عملی خطبات کی مشق',
        'مساجد میں امامت کے لیے رہنمائی',
        'امامت و خطابت کی معتبر سند',
      ],
    },
  },
];
