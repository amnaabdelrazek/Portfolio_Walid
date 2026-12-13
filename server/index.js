import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDb, getContactCollection } from '../lib/mongo.js';
import { validateContactPayload } from '../lib/contactValidation.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 5000;
const IS_PROD = process.env.NODE_ENV === 'production' || process.argv.includes('--prod');
const CLIENT_DIST = path.resolve(__dirname, '..', 'client', 'dist');

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', async (_req, res) => {
    try {
      const db = await getDb();
      await db.command({ ping: 1 });
      res.json({
        status: 'ok',
        database: 'connected',
        service: 'walid-el-sisi-portfolio',
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      res.status(503).json({
        status: 'degraded',
        database: 'disconnected',
        error: err.message,
        timestamp: new Date().toISOString(),
      });
    }
  });

  app.get('/api/contact', async (req, res, next) => {
    try {
      const collection = await getContactCollection();
      const count = await collection.countDocuments();
      const adminSecret = process.env.ADMIN_SECRET;
      const providedKey = req.headers['x-admin-key'];

      if (adminSecret && providedKey === adminSecret) {
        const items = await collection
          .find({})
          .sort({ createdAt: -1 })
          .limit(100)
          .toArray();
        return res.json({ count, items });
      }

      return res.json({ count });
    } catch (err) {
      return next(err);
    }
  });

  app.post('/api/contact', async (req, res, next) => {
    try {
      const { error, data } = validateContactPayload(req.body);
      if (error) {
        return res.status(400).json({ success: false, error });
      }

      const collection = await getContactCollection();
      const receivedAt = new Date();
      const doc = {
        ...data,
        source: 'portfolio-web',
        createdAt: receivedAt,
      };

      const result = await collection.insertOne(doc);

      return res.status(201).json({
        success: true,
        id: result.insertedId.toString(),
        receivedAt: receivedAt.toISOString(),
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
