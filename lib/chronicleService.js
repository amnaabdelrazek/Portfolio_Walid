import { ObjectId } from 'mongodb';
import { getDb } from './mongo.js';
import { parseBody, verifyAdminAccess } from './apiUtils.js';
import { DEFAULT_CHRONICLE_ITEMS } from './defaultChronicleItems.js';

export const CHRONICLE_COLLECTION = 'chronicle_items';
export const META_COLLECTION = 'site_meta';
export const ALLOWED_CATEGORIES = ['all', 'seminars', 'podcast'];
export const ALLOWED_POSITIONS = ['object-top', 'object-center', 'object-bottom'];

function isValidImageSource(src) {
  if (typeof src !== 'string') return false;
  const trimmed = src.trim();
  if (!trimmed || trimmed.length > 1_200_000) return false;
  if (trimmed.startsWith('/images/')) return true;
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(trimmed)) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function normalizeOptionalUrl(url) {
  if (url === undefined || url === null) return '';
  const trimmed = String(url).trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return trimmed;
    }
    return null;
  } catch {
    return null;
  }
}

function normalizeBilingual(value, { required = false, maxLength = 500, fieldName = 'Field' } = {}) {
  const ar = typeof value?.ar === 'string' ? value.ar.trim() : typeof value === 'string' ? value.trim() : '';
  const enRaw = typeof value?.en === 'string' ? value.en.trim() : '';
  const en = enRaw || ar;

  if (required && !ar) {
    return { error: `${fieldName} (Arabic) is required.` };
  }
  if (ar.length > maxLength || en.length > maxLength) {
    return { error: `${fieldName} cannot exceed ${maxLength} characters.` };
  }
  return { value: { ar, en } };
}

function serializeChronicleItem(doc) {
  return {
    id: doc._id.toString(),
    slug: doc.slug || doc._id.toString(),
    src: doc.src || '',
    category: ALLOWED_CATEGORIES.includes(doc.category) ? doc.category : 'all',
    position: ALLOWED_POSITIONS.includes(doc.position) ? doc.position : 'object-top',
    title: {
      ar: doc.title?.ar || '',
      en: doc.title?.en || doc.title?.ar || '',
    },
    caption: {
      ar: doc.caption?.ar || '',
      en: doc.caption?.en || doc.caption?.ar || '',
    },
    linkUrl: doc.linkUrl || '',
    linkLabel: {
      ar: doc.linkLabel?.ar || '',
      en: doc.linkLabel?.en || doc.linkLabel?.ar || '',
    },
    order: typeof doc.order === 'number' ? doc.order : 0,
    isVisible: doc.isVisible !== false,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
  };
}

async function ensureSeeded(db) {
  const collection = db.collection(CHRONICLE_COLLECTION);
  const meta = db.collection(META_COLLECTION);
  const seedFlag = await meta.findOne({ _id: 'chronicle_seed' });
  if (seedFlag?.seeded) return collection;

  const existingCount = await collection.countDocuments();
  if (existingCount === 0) {
    const now = new Date();
    const docs = DEFAULT_CHRONICLE_ITEMS.map((item, idx) => ({
      ...item,
      order: idx + 1,
      isVisible: true,
      createdAt: now,
      updatedAt: now,
    }));
    await collection.insertMany(docs);
  }

  await meta.updateOne(
    { _id: 'chronicle_seed' },
    { $set: { seeded: true, seededAt: new Date() } },
    { upsert: true }
  );

  return collection;
}

function validateChronicleInput(payload, { isUpdate = false } = {}) {
  const data = {};

  if (!isUpdate || payload.title !== undefined) {
    const resTitle = normalizeBilingual(payload.title, {
      required: true,
      maxLength: 180,
      fieldName: 'Title',
    });
    if (resTitle.error) return { error: resTitle.error };
    data.title = resTitle.value;
  }

  if (!isUpdate || payload.caption !== undefined) {
    const resCaption = normalizeBilingual(payload.caption, {
      required: true,
      maxLength: 600,
      fieldName: 'Caption',
    });
    if (resCaption.error) return { error: resCaption.error };
    data.caption = resCaption.value;
  }

  if (!isUpdate || payload.src !== undefined) {
    const src = typeof payload.src === 'string' ? payload.src.trim() : '';
    if (!isValidImageSource(src)) {
      return { error: 'Please provide a valid image URL or uploaded image.' };
    }
    data.src = src;
  }

  if (!isUpdate || payload.category !== undefined) {
    const category = payload.category || 'all';
    if (!ALLOWED_CATEGORIES.includes(category)) {
      return { error: 'Invalid category value.' };
    }
    data.category = category;
  }

  if (!isUpdate || payload.position !== undefined) {
    const position = payload.position || 'object-top';
    if (!ALLOWED_POSITIONS.includes(position)) {
      return { error: 'Invalid image position value.' };
    }
    data.position = position;
  }

  if (!isUpdate || payload.linkUrl !== undefined) {
    const normalizedUrl = normalizeOptionalUrl(payload.linkUrl);
    if (normalizedUrl === null) {
      return { error: 'Link URL must start with http:// or https://.' };
    }
    data.linkUrl = normalizedUrl;
  }

  if (!isUpdate || payload.linkLabel !== undefined) {
    const resLabel = normalizeBilingual(payload.linkLabel || { ar: '', en: '' }, {
      required: false,
      maxLength: 80,
      fieldName: 'Link label',
    });
    if (resLabel.error) return { error: resLabel.error };
    data.linkLabel = resLabel.value;
  }

  if (payload.order !== undefined) {
    const orderNum = Number(payload.order);
    if (!Number.isFinite(orderNum)) {
      return { error: 'Order must be a valid number.' };
    }
    data.order = Math.round(orderNum);
  }

  if (payload.isVisible !== undefined) {
    data.isVisible = Boolean(payload.isVisible);
  }

  return { data };
}

export async function handleChronicleApi(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method === 'GET') {
    const hasAdminHeader = 'x-admin-key' in (req.headers || {});
    if (hasAdminHeader) {
      const auth = verifyAdminAccess(req);
      if (!auth.ok) {
        return res.status(auth.status).json({
          success: false,
          code: auth.code,
          error: auth.error,
        });
      }
    }

    const db = await getDb();
    const collection = await ensureSeeded(db);
    const query = hasAdminHeader ? {} : { isVisible: { $ne: false } };
    const docs = await collection.find(query).sort({ order: 1, createdAt: -1 }).toArray();

    return res.status(200).json({
      success: true,
      items: docs.map(serializeChronicleItem),
    });
  }

  if (req.method === 'POST') {
    const auth = verifyAdminAccess(req);
    if (!auth.ok) {
      return res.status(auth.status).json({
        success: false,
        code: auth.code,
        error: auth.error,
      });
    }

    const payload = parseBody(req.body);
    const { error, data } = validateChronicleInput(payload, { isUpdate: false });
    if (error) {
      return res.status(400).json({ success: false, error });
    }

    const db = await getDb();
    const collection = await ensureSeeded(db);

    let order = data.order;
    if (order === undefined) {
      const firstItem = await collection.find({}).sort({ order: 1 }).limit(1).toArray();
      const minOrder = typeof firstItem[0]?.order === 'number' ? firstItem[0].order : 1;
      order = minOrder - 1;
    }

    const now = new Date();
    const doc = {
      ...data,
      order,
      isVisible: data.isVisible !== false,
      createdAt: now,
      updatedAt: now,
    };

    const result = await collection.insertOne(doc);
    const inserted = await collection.findOne({ _id: result.insertedId });

    return res.status(201).json({
      success: true,
      item: serializeChronicleItem(inserted),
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
      return res.status(400).json({ success: false, error: 'Invalid card ID.' });
    }

    const { error, data } = validateChronicleInput(payload, { isUpdate: true });
    if (error) {
      return res.status(400).json({ success: false, error });
    }

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ success: false, error: 'No valid fields to update.' });
    }

    const db = await getDb();
    const collection = db.collection(CHRONICLE_COLLECTION);
    const objectId = new ObjectId(id);
    const updateResult = await collection.updateOne(
      { _id: objectId },
      { $set: { ...data, updatedAt: new Date() } }
    );

    if (updateResult.matchedCount === 0) {
      return res.status(404).json({ success: false, error: 'Card not found.' });
    }

    const updated = await collection.findOne({ _id: objectId });
    return res.status(200).json({
      success: true,
      item: serializeChronicleItem(updated),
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
      return res.status(400).json({ success: false, error: 'Invalid card ID.' });
    }

    const db = await getDb();
    const collection = db.collection(CHRONICLE_COLLECTION);
    const deleteResult = await collection.deleteOne({ _id: new ObjectId(id) });

    if (deleteResult.deletedCount === 0) {
      return res.status(404).json({ success: false, error: 'Card not found.' });
    }

    return res.status(200).json({
      success: true,
      id,
    });
  }

  res.setHeader('Allow', 'GET, POST, PATCH, DELETE, OPTIONS');
  return res.status(405).json({ success: false, error: 'Method not allowed.' });
}
