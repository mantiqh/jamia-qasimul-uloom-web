// Return a translation key so an error stays localized when the language changes.
export async function submitForm(
  endpoint: '/api/admission' | '/api/contact',
  data: FormData | Record<string, string>,
): Promise<string | null> {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      ...(data instanceof FormData
        ? { body: data }
        : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
    });
    if (response.ok) return null;
    if (response.status === 400) {
      const { field } = await response.json();
      switch (field) {
        case 'email':
          return 'submission.email';
        case 'phone':
        case 'contactNumber':
        case 'whatsappNumber':
          return 'submission.phone';
        case 'dateOfBirth':
          return 'submission.dob';
        case 'photoFile':
          return 'submission.photo';
        default:
          return 'submission.invalid';
      }
    }
  } catch {
    // Use the same safe message for network errors and failed delivery.
  }
  return 'submission.failed';
}
