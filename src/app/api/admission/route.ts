import { coursesData } from '@/data/courses.data';
import { emailField, invalidInput, phoneField, readFields, sendMail } from '@/lib/mail';
import { type AdmissionFormData, MAX_PHOTO_BYTES, PHOTO_TYPES } from '@/types/admission.types';

function parseDate(value: string) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) return null;
  const [day, month, year] = value.split('/').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
}

function choice(...options: string[]) {
  return {
    max: Math.max(...options.map((option) => option.length)),
    valid: (value: string) => options.includes(value),
  };
}

type AdmissionField = Exclude<keyof AdmissionFormData, 'photoFile' | 'guardianDeclaration'>;

export async function POST(request: Request) {
  // Allow room for the text fields and multipart boundaries in addition to the photo.
  if (Number(request.headers.get('content-length')) > MAX_PHOTO_BYTES + 64 * 1024) {
    return invalidInput('photoFile');
  }
  const data = await request.formData().catch(() => null);
  if (!data) return invalidInput();

  const fields = readFields<AdmissionField>(data, {
    fullNameEn: { max: 150 },
    fullNameUr: { max: 150, optional: true },
    dateOfBirth: { max: 10 },
    age: { max: 2, valid: (age) => /^\d+$/.test(age) && Number(age) >= 5 && Number(age) <= 75 },
    gender: choice('male', 'female'),
    nationality: { max: 100 },
    idNumber: { max: 64 },
    fatherName: { max: 150 },
    motherName: { max: 150 },
    contactNumber: phoneField,
    whatsappNumber: phoneField,
    email: emailField,
    guardianOccupation: { max: 150, optional: true },
    residentialAddress: { max: 1000, multiline: true },
    city: { max: 100 },
    state: { max: 100 },
    country: { max: 100 },
    postalCode: { max: 20 },
    academicQualification: { max: 250 },
    quranProficiency: choice('none', 'nazira', 'tajweed', 'hifz'),
    arabicProficiency: choice('beginner', 'intermediate', 'advanced'),
    previousMadrasa: { max: 250, optional: true },
    selectedCourseId: { max: 80 },
    studyMode: choice('campus', 'online', 'flexible'),
    preferredBatch: choice('morning', 'evening', 'weekend'),
    applicantDeclaration: choice('true'),
    signatureName: { max: 150 },
    applicationDate: { max: 10 },
  });
  if (fields instanceof Response) return fields;

  const applicationDate = parseDate(fields.applicationDate);
  if (!applicationDate) return invalidInput('applicationDate');
  const birthDate = parseDate(fields.dateOfBirth);
  if (!birthDate || birthDate >= applicationDate || birthDate > new Date()) {
    return invalidInput('dateOfBirth');
  }

  const course = coursesData.find(({ id }) => id === fields.selectedCourseId);
  if (!course) return invalidInput('selectedCourseId');

  const photo = data.get('photoFile');
  let attachment;
  if (photo) {
    if (typeof photo === 'string' || photo.size > MAX_PHOTO_BYTES) return invalidInput('photoFile');
    if (photo.size > 0) {
      if (!PHOTO_TYPES.includes(photo.type)) return invalidInput('photoFile');
      attachment = {
        filename: `student-photo.${photo.type.split('/')[1]}`,
        content: Buffer.from(await photo.arrayBuffer()).toString('base64'),
      };
    }
  }

  return sendMail({
    subject: `[Admission Application] ${fields.fullNameEn} - ${course.title.en}`,
    replyTo: fields.email,
    attachments: attachment ? [attachment] : undefined,
    sections: {
      Student: {
        'Full name (English)': fields.fullNameEn,
        'Full name (Urdu)': fields.fullNameUr,
        'Date of birth': fields.dateOfBirth,
        Age: fields.age,
        Gender: fields.gender,
        Nationality: fields.nationality,
        'Aadhaar / National ID / Passport': fields.idNumber,
        Photograph: attachment?.filename ?? '',
      },
      'Guardian and contact details': {
        "Father's name": fields.fatherName,
        "Mother's name": fields.motherName,
        'Contact number': fields.contactNumber,
        WhatsApp: fields.whatsappNumber,
        Email: fields.email,
        'Guardian occupation': fields.guardianOccupation,
        'Residential address': fields.residentialAddress,
        City: fields.city,
        State: fields.state,
        Country: fields.country,
        'Postal code': fields.postalCode,
      },
      'Academic background': {
        Qualification: fields.academicQualification,
        'Quran proficiency': fields.quranProficiency,
        'Arabic proficiency': fields.arabicProficiency,
        'Previous madrasa': fields.previousMadrasa,
      },
      Program: {
        Course: `${course.title.en} (${course.id})`,
        Duration: course.duration.en,
        'Study mode': fields.studyMode,
        'Preferred batch': fields.preferredBatch,
      },
      Declaration: {
        'Applicant declaration': 'Accepted',
        Signature: fields.signatureName,
        'Application date': fields.applicationDate,
      },
    },
  });
}
