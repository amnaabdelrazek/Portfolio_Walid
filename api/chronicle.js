import { handleChronicleApi } from '../lib/chronicleService.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-key');

  try {
    return await handleChronicleApi(req, res);
  } catch (err) {
    console.error('[API /chronicle Error]', err);
    return res.status(500).json({
      success: false,
      error: 'Database service unavailable. Please try again later.',
    });
  }
}
