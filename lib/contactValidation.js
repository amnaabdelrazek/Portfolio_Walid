export const ALLOWED_PURPOSES = new Set([
  'general',
  'episode',
  'seminar',
  'media',
  'appreciation',
]);

/**
 * Validates and normalizes incoming contact form payloads.
 * @param {unknown} body
 * @returns {{ error?: string, data?: { fullName: string, contactInfo: string, purpose: string, message: string } }}
 */
export function validateContactPayload(body) {
  const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : '';
  const contactInfo = typeof body?.contactInfo === 'string' ? body.contactInfo.trim() : '';
  const purpose = typeof body?.purpose === 'string' ? body.purpose.trim() : 'general';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (fullName.length < 2 || fullName.length > 120) {
    return { error: 'Full name must be between 2 and 120 characters.' };
  }
  if (contactInfo.length < 4 || contactInfo.length > 150) {
    return { error: 'Please provide a valid email address or phone number.' };
  }
  if (!ALLOWED_PURPOSES.has(purpose)) {
    return { error: 'Invalid contact purpose selected.' };
  }
  if (message.length < 5 || message.length > 2500) {
    return { error: 'Message must be between 5 and 2500 characters.' };
  }

  return { data: { fullName, contactInfo, purpose, message } };
}
