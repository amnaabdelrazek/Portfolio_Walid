import { getDb } from '../lib/mongo.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ status: 'error', error: 'Method not allowed.' });
  }

  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return res.status(200).json({
      status: 'ok',
      database: 'connected',
      service: 'walid-el-sisi-portfolio',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error('[API /health Error]', err);
    return res.status(503).json({
      status: 'degraded',
      database: 'disconnected',
      error: err.message,
      timestamp: new Date().toISOString(),
    });
  }
}
