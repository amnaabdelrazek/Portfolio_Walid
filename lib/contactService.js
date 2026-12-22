import crypto from 'node:crypto';
import { ObjectId } from 'mongodb';
import { getContactCollection } from './mongo.js';
import { validateContactPayload } from './contactValidation.js';

export const ALLOWED_STATUSES = ['new', 'in_review', 'replied', 'archived'];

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

function getHeaderValue(headers, name) {
  const raw = headers?.[name];
  if (Array.isArray(raw)) return raw[0] || '';
  return typeof raw === 'string' ? raw : '';
}

function safeSecretMatch(provided, expected) {
  const a = crypto.createHash('sha256').update(String(provided)).digest();
  const b = crypto.createHash('sha256').update(String(expected)).digest();
  return crypto.timingSafeEqual(a, b);
}

function verifyAdminAccess(req) {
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

function serializeRequest(doc) {
  return {
    id: doc._id.toString(),
    fullName: doc.fullName || '',
    contactInfo: doc.contactInfo || '',
    purpose: doc.purpose || '',
    message: doc.message || '',
    status: ALLOWED_STATUSES.includes(doc.status) ? doc.status : 'new',
    adminNotes: typeof doc.adminNotes === 'string' ? doc.adminNotes : '',
    source: doc.source || 'portfolio-web',
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function getRequestStats(collection) {
  const grouped = await collection
    .aggregate([
      {
        $group: {
          _id: { $ifNull: ['$status', 'new'] },
          count: { $sum: 1 },
        },
      },
    ])
    .toArray();

  const stats = {
    total: 0,
    new: 0,
    in_review: 0,
    replied: 0,
    archived: 0,
  };

  for (const row of grouped) {
    const key = ALLOWED_STATUSES.includes(row._id) ? row._id : 'new';
    stats[key] += row.count;
    stats.total += row.count;
  }

  return stats;
}

function buildSearchFilter(statusParam, queryParam) {
  const conditions = [];

  if (statusParam && statusParam !== 'all' && ALLOWED_STATUSES.includes(statusParam)) {
    if (statusParam === 'new') {
      conditions.push({
        $or: [{ status: 'new' }, { status: { $exists: false } }, { status: null }],
      });
    } else {
      conditions.push({ status: statusParam });
    }
  }

  const trimmedQuery = typeof queryParam === 'string' ? queryParam.trim() : '';
  if (trimmedQuery) {
    const regex = new RegExp(escapeRegex(trimmedQuery), 'i');
    conditions.push({
      $or: [
        { fullName: regex },
        { contactInfo: regex },
        { purpose: regex },
        { message: regex },
        { adminNotes: regex },
      ],
    });
  }

  if (conditions.length === 0) return {};
  if (conditions.length === 1) return conditions[0];
  return { $and: conditions };
}

export async function handleContactApi(req, res, { defaultSource = 'portfolio-web' } = {}) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method === 'GET') {
    const hasAdminHeader = 'x-admin-key' in (req.headers || {});
    if (!hasAdminHeader) {
      const collection = await getContactCollection();
      const count = await collection.countDocuments();
      return res.status(200).json({ count });
    }

    const auth = verifyAdminAccess(req);
    if (!auth.ok) {
      return res.status(auth.status).json({
        success: false,
        code: auth.code,
        error: auth.error,
      });
    }

    const collection = await getContactCollection();
    const statusParam = typeof req.query?.status === 'string' ? req.query.status : 'all';
    const queryParam = typeof req.query?.q === 'string' ? req.query.q : '';
    const filter = buildSearchFilter(statusParam, queryParam);

    const [stats, docs] = await Promise.all([
      getRequestStats(collection),
      collection.find(filter).sort({ createdAt: -1 }).limit(200).toArray(),
    ]);

    return res.status(200).json({
      success: true,
      count: stats.total,
      stats,
      items: docs.map(serializeRequest),
    });
  }

  if (req.method === 'POST') {
    const payload = parseBody(req.body);
    const { error, data } = validateContactPayload(payload);
    if (error) {
      return res.status(400).json({ success: false, error });
    }

    const collection = await getContactCollection();
    const now = new Date();
    const result = await collection.insertOne({
      ...data,
      status: 'new',
      adminNotes: '',
      source: defaultSource,
      createdAt: now,
      updatedAt: now,
    });

    return res.status(201).json({
      success: true,
      id: result.insertedId.toString(),
      receivedAt: now.toISOString(),
    });
  }

  if (req.method === 'PATCH') {
    const auth = verifyAdminAccess(req);
    if (!auth.ok) {
      return res.status(auth.status).json({
        success: false,
        code: auth.code,
        error: auth.error,
      });
    }

    const payload = parseBody(req.body);
    const id = typeof payload?.id === 'string' ? payload.id.trim() : '';
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, error: 'Invalid request ID.' });
    }

    const updates = {};
    if (payload.status !== undefined) {
      if (!ALLOWED_STATUSES.includes(payload.status)) {
        return res.status(400).json({ success: false, error: 'Invalid status value.' });
      }
      updates.status = payload.status;
    }

    if (payload.adminNotes !== undefined) {
      if (typeof payload.adminNotes !== 'string') {
        return res.status(400).json({ success: false, error: 'Admin notes must be a string.' });
      }
      const trimmedNotes = payload.adminNotes.trim();
      if (trimmedNotes.length > 2000) {
        return res.status(400).json({ success: false, error: 'Admin notes cannot exceed 2000 characters.' });
      }
      updates.adminNotes = trimmedNotes;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, error: 'No valid update fields provided.' });
    }

    const collection = await getContactCollection();
    updates.updatedAt = new Date();
    const objectId = new ObjectId(id);
    const updateResult = await collection.updateOne({ _id: objectId }, { $set: updates });

    if (updateResult.matchedCount === 0) {
      return res.status(404).json({ success: false, error: 'Request not found.' });
    }

    const updatedDoc = await collection.findOne({ _id: objectId });
    const stats = await getRequestStats(collection);

    return res.status(200).json({
      success: true,
      item: serializeRequest(updatedDoc),
      stats,
    });
  }

  if (req.method === 'DELETE') {
    const auth = verifyAdminAccess(req);
    if (!auth.ok) {
      return res.status(auth.status).json({
        success: false,
        code: auth.code,
        error: auth.error,
      });
    }

    const payload = parseBody(req.body);
    const id =
      (typeof req.query?.id === 'string' ? req.query.id.trim() : '') ||
      (typeof payload?.id === 'string' ? payload.id.trim() : '');

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, error: 'Invalid request ID.' });
    }

    const collection = await getContactCollection();
    const deleteResult = await collection.deleteOne({ _id: new ObjectId(id) });
    if (deleteResult.deletedCount === 0) {
      return res.status(404).json({ success: false, error: 'Request not found.' });
    }

    const stats = await getRequestStats(collection);

    return res.status(200).json({
      success: true,
      id,
      stats,
    });
  }

  res.setHeader('Allow', 'GET, POST, PATCH, DELETE, OPTIONS');
  return res.status(405).json({ success: false, error: 'Method not allowed.' });
}
