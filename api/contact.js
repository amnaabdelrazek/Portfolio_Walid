import { getContactCollection } from '../lib/mongo.js';
import { validateContactPayload } from '../lib/contactValidation.js';

function parseBody(body) {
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

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-key');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  try {
    const collection = await getContactCollection();

    if (req.method === 'GET') {
      const count = await collection.countDocuments();
      const adminSecret = process.env.ADMIN_SECRET;
      const providedKey = req.headers['x-admin-key'];

      if (adminSecret && providedKey === adminSecret) {
        const items = await collection
          .find({})
          .sort({ createdAt: -1 })
          .limit(100)
          .toArray();
        return res.status(200).json({ count, items });
      }

      return res.status(200).json({ count });
    }

    if (req.method === 'POST') {
      const payload = parseBody(req.body);
      const { error, data } = validateContactPayload(payload);
      if (error) {
        return res.status(400).json({ success: false, error });
      }

      const receivedAt = new Date();
      const result = await collection.insertOne({
        ...data,
        source: 'portfolio-vercel',
        createdAt: receivedAt,
      });

      return res.status(201).json({
        success: true,
        id: result.insertedId.toString(),
        receivedAt: receivedAt.toISOString(),
      });
    }

    res.setHeader('Allow', 'GET, POST, OPTIONS');
    return res.status(405).json({ success: false, error: 'Method not allowed.' });
  } catch (err) {
    console.error('[API /contact Error]', err);
    return res.status(500).json({
      success: false,
      error: 'Database service unavailable. Please try again later.',
    });
  }
}
