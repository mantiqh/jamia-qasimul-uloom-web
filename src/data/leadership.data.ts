import { LocalizedString } from '@/types/i18n.types';

export interface FacultyLeader {
  id: string;
  name: LocalizedString;
  title: LocalizedString;
  qualification: LocalizedString;
  phone: string;
  email: string;
  bio: LocalizedString;
}

export const leadershipData: FacultyLeader[] = [
  {
    id: 'dr-abdulrahim-sayed',
    name: {
      en: 'Dr. Abdulrahim Sayed',
      ur: 'ڈاکٹر عبد الرحیم سید',
    },
    title: {
      en: 'Founder & Chief Academic Advisor',
      ur: 'بانی و چیف اکیڈمک ایڈوائزر',
    },
    qualification: {
      en: 'Ph.D., Islamic Studies & Educational Leadership',
      ur: 'پی ایچ ڈی، اسلامیات و تعلیمی رہنمائی',
    },
    phone: '+91 8495914414',
    email: 'jamiyaqasimululoom01@gmail.com',
    bio: {
      en: 'A dedicated scholar and visionary educationalist devoted to establishing high-standard Islamic academic infrastructure that synthesizes deep spiritual heritage with practical leadership for modern generations.',
      ur: 'ایک مخلص مفکر اور تعلیمی رہنما جو روایتی دینی تعلیم اور عصری تقاضوں کے درمیان ایک مضبوط تعلیمی پل تعمیر کرنے کے لیے شب و روز کوشاں ہیں۔',
    },
  },
  {
    id: 'mufti-muhammad-sadiq',
    name: {
      en: 'Mufti Muhammad Sadiq Qasmi',
      ur: 'مفتی محمد صادق قاسمی',
    },
    title: {
      en: 'Dean of Academic Affairs & Senior Mufti',
      ur: 'ناظمِ تعلیمات و مفتیِ جامعہ',
    },
    qualification: {
      en: 'Fazil Darul Uloom Deoband & Ifta Specialist',
      ur: 'فاضل دارالعلوم دیوبند و متخصص فی الافتاء',
    },
    phone: '+91 9568889469',
    email: 'jamiyaqasimululoom01@gmail.com',
    bio: {
      en: 'Senior jurist and Hadith instructor overseeing curriculum delivery, theological oversight, faculty appointments, and spiritual discipline across all campus and online departments.',
      ur: 'دارالعلوم دیوبند کے فاضل و مفتی، جو جامعہ کے نصابِ تعلیم، اساتذہ کی تربیت، دینی فتاویٰ، اور طلبہ کی روحانی و علمی نگرانی فرماتے ہیں۔',
    },
  },
];
