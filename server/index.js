import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDb } from '../lib/mongo.js';
import { handleContactApi } from '../lib/contactService.js';
import { handleChronicleApi } from '../lib/chronicleService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 5000;
const IS_PROD = process.env.NODE_ENV === 'production' || process.argv.includes('--prod');
const CLIENT_DIST = path.resolve(__dirname, '..', 'client', 'dist');

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '2mb' }));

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

  app.all('/api/contact', async (req, res, next) => {
    try {
      return await handleContactApi(req, res, { defaultSource: 'portfolio-web' });
    } catch (err) {
      return next(err);
    }
  });

  app.all('/api/chronicle', async (req, res, next) => {
    try {
      return await handleChronicleApi(req, res);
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
