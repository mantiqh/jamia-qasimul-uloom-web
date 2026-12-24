import 'server-only';

interface FieldRule {
  max: number;
  optional?: boolean;
  multiline?: boolean;
  valid?: (value: string) => boolean;
}

export const emailField: FieldRule = {
  max: 254,
  valid(value) {
    const [mailbox, domain, extra] = value.split('@');
    if (extra !== undefined || !domain?.includes('.') || mailbox.length > 64) return false;
    return (
      mailbox.split('.').every((part) => /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+$/i.test(part)) &&
      domain.split('.').every((part) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(part))
    );
  },
};

export const phoneField: FieldRule = {
  max: 32,
  valid: (value) => /^\+?[\p{Nd} ().-]+$/u.test(value) && value.replace(/\P{Nd}/gu, '').length >= 6,
};

export function invalidInput(field?: string) {
  return Response.json(
    { error: field ? `Invalid or missing field: ${field}.` : 'Invalid request body.', field },
    { status: 400 },
  );
}

export function readFields<K extends string>(
  data: FormData | Record<string, unknown>,
  rules: Record<K, FieldRule>,
) {
  const fields = {} as Record<K, string>;
  for (const key in rules) {
    const rule = rules[key];
    const raw = data instanceof FormData ? data.get(key) : data[key];
    const value = raw == null && rule.optional ? '' : raw;
    if (typeof value !== 'string' || value.length > rule.max) return invalidInput(key);

    const trimmed = value.trim();
    if (
      (!trimmed && !rule.optional) ||
      (!rule.multiline && /[\r\n]/.test(trimmed)) ||
      (rule.valid && !rule.valid(trimmed))
    ) {
      return invalidInput(key);
    }
    fields[key] = trimmed;
  }
  return fields;
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

interface Mail {
  subject: string;
  replyTo: string;
  sections: Record<string, Record<string, string>>;
  attachments?: { filename: string; content: string }[];
}

export async function sendMail({ subject, replyTo, sections, attachments }: Mail) {
  const key = process.env.MAIL_KEY?.trim();
  const from = process.env.SEND_FROM?.trim();
  const to = process.env.SEND_TO?.trim();
  if (!key || !from || !to) {
    return Response.json({ error: 'Email delivery is not configured.' }, { status: 500 });
  }

  const text: string[] = [];
  const html: string[] = [];
  for (const [heading, fields] of Object.entries(sections)) {
    text.push(heading);
    html.push(`<h2>${escapeHtml(heading)}</h2>`);
    for (const [label, value] of Object.entries(fields)) {
      const display = value || 'Not provided';
      text.push(`${label}: ${display}`);
      html.push(
        `<p><strong>${escapeHtml(label)}:</strong> <span dir="auto" style="white-space:pre-wrap">${escapeHtml(display)}</span></p>`,
      );
    }
    text.push('');
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: replyTo,
        subject,
        text: text.join('\n').trim(),
        html: html.join('\n'),
        attachments,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (response.ok) return Response.json({ success: true });
  } catch {
    // Treat timeouts and connection failures like provider rejections.
  }
  return Response.json({ error: 'Unable to send email. Please try again.' }, { status: 502 });
}
