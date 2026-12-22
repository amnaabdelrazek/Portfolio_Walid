import crypto from 'node:crypto';

export function parseBody(body) {
  if (!body) return {};
  if (typeof body === 'string') {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }
  return body;
}

export function getHeaderValue(headers, name) {
  const raw = headers?.[name];
  if (Array.isArray(raw)) return raw[0] || '';
  return typeof raw === 'string' ? raw : '';
}

function safeSecretMatch(provided, expected) {
  const a = crypto.createHash('sha256').update(String(provided)).digest();
  const b = crypto.createHash('sha256').update(String(expected)).digest();
  return crypto.timingSafeEqual(a, b);
}

export function verifyAdminAccess(req) {
  const adminSecret = process.env.ADMIN_SECRET;
  const providedKey = getHeaderValue(req.headers, 'x-admin-key').trim();

  if (!adminSecret) {
    return {
      ok: false,
      status: 503,
      code: 'ADMIN_SECRET_NOT_CONFIGURED',
      error: 'ADMIN_SECRET is not configured on the server.',
    };
  }

  if (!providedKey || !safeSecretMatch(providedKey, adminSecret)) {
    return {
      ok: false,
      status: 401,
      code: 'INVALID_ADMIN_KEY',
      error: 'Invalid admin password.',
    };
  }

  return { ok: true };
}
