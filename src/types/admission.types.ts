export type Gender = 'male' | 'female';
export type StudyMode = 'campus' | 'online' | 'flexible';
export type PreferredBatch = 'morning' | 'evening' | 'weekend';
export type QuranProficiency = 'nazira' | 'tajweed' | 'hifz' | 'none';
export type ArabicProficiency = 'beginner' | 'intermediate' | 'advanced';

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export interface AdmissionFormData {
  // Student Personal Details
  fullNameEn: string;
  fullNameUr: string;
  dateOfBirth: string;
  age: string;
  gender: Gender;
  nationality: string;
  idNumber: string; // Aadhaar / Passport
  photoFile?: File | null;

  // Guardian & Contact Details
  fatherName: string;
  motherName: string;
  contactNumber: string;
  whatsappNumber: string;
  email: string;
  guardianOccupation: string;
  residentialAddress: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;

  // Academic & Islamic Background
  academicQualification: string;
  quranProficiency: QuranProficiency;
  arabicProficiency: ArabicProficiency;
  previousMadrasa: string;

  // Program Selection
  selectedCourseId: string;
  studyMode: StudyMode;
  preferredBatch: PreferredBatch;

  // Declaration
  applicantDeclaration: boolean;
  guardianDeclaration?: boolean;
  signatureName: string;
  applicationDate: string;
}
