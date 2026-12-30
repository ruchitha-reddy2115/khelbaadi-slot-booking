
/**
 * Normalises Indian mobile numbers.
 * Accepts:
 * 9876543210
 * 98765 43210
 * 98765-43210
 * +91 9876543210
 * 91 9876543210
 * 09876543210
 *
 * Returns 10 digits or null.
 */
export function normalisePhone(raw) {
  if (typeof raw !== 'string') return null;

  let phone = raw.replace(/[\s-]/g, '');

  if (phone.startsWith('+91')) {
    phone = phone.slice(3);
  } else if (phone.startsWith('91') && phone.length === 12) {
    phone = phone.slice(2);
  }

  if (phone.length === 11 && phone.startsWith('0')) {
    phone = phone.slice(1);
  }

  return /^[6-9]\d{9}$/.test(phone) ? phone : null;
}

