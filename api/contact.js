import { handleContactApi } from '../lib/contactService.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-key');

  try {
    return await handleContactApi(req, res, { defaultSource: 'portfolio-vercel' });
  } catch (err) {
    console.error('[API /contact Error]', err);
    return res.status(500).json({
      success: false,
      error: 'Database service unavailable. Please try again later.',
    });
  }
}
