import { ObjectId } from 'mongodb';
import { getDb } from './mongo.js';
import { parseBody, verifyAdminAccess } from './apiUtils.js';
import { DEFAULT_CHRONICLE_CONFIG, DEFAULT_CHRONICLE_ITEMS } from './defaultChronicleItems.js';

export const CHRONICLE_COLLECTION = 'chronicle_items';
export const META_COLLECTION = 'site_meta';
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

function serializeConfig(doc) {
  const source = doc || DEFAULT_CHRONICLE_CONFIG;
  const rawCats = Array.isArray(source.categories) && source.categories.length > 0
    ? source.categories
    : DEFAULT_CHRONICLE_CONFIG.categories;

  return {
    kicker: {
      ar: source.kicker?.ar || DEFAULT_CHRONICLE_CONFIG.kicker.ar,
      en: source.kicker?.en || source.kicker?.ar || DEFAULT_CHRONICLE_CONFIG.kicker.en,
    },
    title: {
      ar: source.title?.ar || DEFAULT_CHRONICLE_CONFIG.title.ar,
      en: source.title?.en || source.title?.ar || DEFAULT_CHRONICLE_CONFIG.title.en,
    },
    lead: {
      ar: source.lead?.ar || DEFAULT_CHRONICLE_CONFIG.lead.ar,
      en: source.lead?.en || source.lead?.ar || DEFAULT_CHRONICLE_CONFIG.lead.en,
    },
    showMore: {
      ar: source.showMore?.ar || DEFAULT_CHRONICLE_CONFIG.showMore.ar,
      en: source.showMore?.en || source.showMore?.ar || DEFAULT_CHRONICLE_CONFIG.showMore.en,
    },
    showLess: {
      ar: source.showLess?.ar || DEFAULT_CHRONICLE_CONFIG.showLess.ar,
      en: source.showLess?.en || source.showLess?.ar || DEFAULT_CHRONICLE_CONFIG.showLess.en,
    },
    categories: rawCats.map((cat) => ({
      key: String(cat.key),
      label: {
        ar: cat.label?.ar || '',
        en: cat.label?.en || cat.label?.ar || '',
      },
    })),
  };
}

function serializeChronicleItem(doc, validCategoryKeys) {
  const cat = validCategoryKeys.has(doc.category) ? doc.category : 'all';
  return {
    id: doc._id.toString(),
    slug: doc.slug || doc._id.toString(),
    src: doc.src || '',
    category: cat,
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

  const [seedFlag, existingConfig] = await Promise.all([
    meta.findOne({ _id: 'chronicle_seed' }),
    meta.findOne({ _id: 'chronicle_config' }),
  ]);

  if (!seedFlag?.seeded) {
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
  }

  let configDoc = existingConfig;
  if (!configDoc) {
    configDoc = {
      _id: 'chronicle_config',
      ...DEFAULT_CHRONICLE_CONFIG,
      updatedAt: new Date(),
    };
    await meta.updateOne(
      { _id: 'chronicle_config' },
      { $setOnInsert: configDoc },
      { upsert: true }
    );
    configDoc = await meta.findOne({ _id: 'chronicle_config' });
  }

  return { collection, meta, config: serializeConfig(configDoc) };
}

function validateChronicleInput(payload, validCategoryKeys, { isUpdate = false } = {}) {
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
    if (!validCategoryKeys.has(category)) {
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

function validateConfigInput(payload) {
  const kicker = normalizeBilingual(payload?.kicker, {
    required: true,
    maxLength: 120,
    fieldName: 'Section kicker',
  });
  if (kicker.error) return { error: kicker.error };

  const title = normalizeBilingual(payload?.title, {
    required: true,
    maxLength: 120,
    fieldName: 'Section title',
  });
  if (title.error) return { error: title.error };

  const lead = normalizeBilingual(payload?.lead, {
    required: true,
    maxLength: 400,
    fieldName: 'Section description',
  });
  if (lead.error) return { error: lead.error };

  const showMore = normalizeBilingual(payload?.showMore || DEFAULT_CHRONICLE_CONFIG.showMore, {
    required: true,
    maxLength: 60,
    fieldName: 'Show more label',
  });
  if (showMore.error) return { error: showMore.error };

  const showLess = normalizeBilingual(payload?.showLess || DEFAULT_CHRONICLE_CONFIG.showLess, {
    required: true,
    maxLength: 60,
    fieldName: 'Show less label',
  });
  if (showLess.error) return { error: showLess.error };

  if (!Array.isArray(payload?.categories) || payload.categories.length === 0) {
    return { error: 'At least one category tab is required.' };
  }
  if (payload.categories.length > 12) {
    return { error: 'Maximum 12 category tabs allowed.' };
  }

  const seenKeys = new Set();
  const categories = [];
  for (const rawCat of payload.categories) {
    const key = typeof rawCat?.key === 'string' ? rawCat.key.trim() : '';
    if (!/^[a-zA-Z0-9_-]{2,40}$/.test(key)) {
      return { error: 'Invalid category key format.' };
    }
    if (seenKeys.has(key)) {
      return { error: `Duplicate category key: ${key}` };
    }
    seenKeys.add(key);

    const label = normalizeBilingual(rawCat?.label, {
      required: true,
      maxLength: 60,
      fieldName: 'Tab label',
    });
    if (label.error) return { error: label.error };

    categories.push({ key, label: label.value });
  }

  if (!seenKeys.has('all')) {
    return { error: 'The main "all" tab must be present.' };
  }

  return {
    data: {
      kicker: kicker.value,
      title: title.value,
      lead: lead.value,
      showMore: showMore.value,
      showLess: showLess.value,
      categories,
    },
  };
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
    const { collection, config } = await ensureSeeded(db);
    const validCategoryKeys = new Set(config.categories.map((c) => c.key));
    const query = hasAdminHeader ? {} : { isVisible: { $ne: false } };
    const docs = await collection.find(query).sort({ order: 1, createdAt: -1 }).toArray();

    return res.status(200).json({
      success: true,
      config,
      items: docs.map((doc) => serializeChronicleItem(doc, validCategoryKeys)),
    });
  }

  if (req.method === 'PUT') {
    const auth = verifyAdminAccess(req);
    if (!auth.ok) {
      return res.status(auth.status).json({
        success: false,
        code: auth.code,
        error: auth.error,
      });
    }

    const payload = parseBody(req.body);
    const { error, data } = validateConfigInput(payload);
    if (error) {
      return res.status(400).json({ success: false, error });
    }

    const db = await getDb();
    const { collection, meta } = await ensureSeeded(db);
    const nextKeys = data.categories.map((c) => c.key);

    await Promise.all([
      meta.updateOne(
        { _id: 'chronicle_config' },
        { $set: { ...data, updatedAt: new Date() } },
        { upsert: true }
      ),
      collection.updateMany(
        { category: { $nin: nextKeys } },
        { $set: { category: 'all', updatedAt: new Date() } }
      ),
    ]);

    const updatedConfigDoc = await meta.findOne({ _id: 'chronicle_config' });
    return res.status(200).json({
      success: true,
      config: serializeConfig(updatedConfigDoc),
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

    const db = await getDb();
    const { collection, config } = await ensureSeeded(db);
    const validCategoryKeys = new Set(config.categories.map((c) => c.key));

    const payload = parseBody(req.body);
    const { error, data } = validateChronicleInput(payload, validCategoryKeys, { isUpdate: false });
    if (error) {
      return res.status(400).json({ success: false, error });
    }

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
      item: serializeChronicleItem(inserted, validCategoryKeys),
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

    const db = await getDb();
    const { collection, config } = await ensureSeeded(db);
    const validCategoryKeys = new Set(config.categories.map((c) => c.key));

    const { error, data } = validateChronicleInput(payload, validCategoryKeys, { isUpdate: true });
    if (error) {
      return res.status(400).json({ success: false, error });
    }

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ success: false, error: 'No valid fields to update.' });
    }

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
      item: serializeChronicleItem(updated, validCategoryKeys),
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

  res.setHeader('Allow', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  return res.status(405).json({ success: false, error: 'Method not allowed.' });
}
