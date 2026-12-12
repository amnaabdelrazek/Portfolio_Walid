import express from 'express';
import cors from 'cors';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 5000;
const IS_PROD = process.env.NODE_ENV === 'production' || process.argv.includes('--prod');
const DATA_DIR = path.join(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const CLIENT_DIST = path.resolve(__dirname, '..', 'client', 'dist');

const ALLOWED_PURPOSES = new Set(['general', 'episode', 'seminar', 'media', 'appreciation']);

/**
 * Reads stored contact messages from disk, initializing an empty array if missing.
 * @returns {Promise<Array<object>>}
 */
async function readMessages() {
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

/**
 * Persists the contact messages list safely to disk.
 * @param {Array<object>} messages
 */
async function writeMessages(messages) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf8');
}

/**
 * Validates and normalizes incoming contact form payloads.
 * @param {object} body
 */
function validateContactPayload(body) {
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

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'walid-el-sisi-portfolio',
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/contact', async (_req, res, next) => {
    try {
      const messages = await readMessages();
      res.json({ count: messages.length, items: messages });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/contact', async (req, res, next) => {
    try {
      const { error, data } = validateContactPayload(req.body);
      if (error) {
        return res.status(400).json({ success: false, error });
      }

      const entry = {
        id: crypto.randomUUID(),
        ...data,
        receivedAt: new Date().toISOString(),
      };

      const existing = await readMessages();
      existing.unshift(entry);
      await writeMessages(existing);

      return res.status(201).json({
        success: true,
        id: entry.id,
        receivedAt: entry.receivedAt,
      });
    } catch (err) {
      return next(err);
    }
  });

  if (IS_PROD) {
    app.use(express.static(CLIENT_DIST));
    app.use((req, res, next) => {
      if (req.path.startsWith('/api')) return next();
      res.sendFile(path.join(CLIENT_DIST, 'index.html'));
    });
  }

  app.use((err, _req, res, _next) => {
    console.error('[Server Error]', err);
    res.status(500).json({ success: false, error: 'Internal server error.' });
  });

  return app;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT} (mode: ${IS_PROD ? 'production' : 'development'})`);
  });
}
