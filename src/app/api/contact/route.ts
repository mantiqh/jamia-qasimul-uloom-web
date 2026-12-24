import { emailField, invalidInput, phoneField, readFields, sendMail } from '@/lib/mail';

export async function POST(request: Request) {
  if (Number(request.headers.get('content-length')) > 64 * 1024) return invalidInput();
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== 'object' || Array.isArray(data)) return invalidInput();

  const fields = readFields(data, {
    name: { max: 150 },
    email: emailField,
    phone: phoneField,
    subject: { max: 200 },
    message: { max: 5000, multiline: true },
  });
  if (fields instanceof Response) return fields;

  return sendMail({
    subject: `[Contact Inquiry] ${fields.subject}`,
    replyTo: fields.email,
    sections: {
      'Contact inquiry': {
        Name: fields.name,
        Email: fields.email,
        Phone: fields.phone,
        Subject: fields.subject,
        Message: fields.message,
      },
    },
  });
}
