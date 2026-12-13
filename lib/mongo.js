import { MongoClient } from 'mongodb';

const DEFAULT_DB_NAME = 'walid_portfolio';
export const CONTACT_COLLECTION = 'contact_messages';

/**
 * Returns a cached MongoDB database instance suitable for both Express and Vercel Serverless.
 * @returns {Promise<import('mongodb').Db>}
 */
export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('Missing MONGODB_URI environment variable.');
  }

  if (!globalThis.__mongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    });
    globalThis.__mongoClientPromise = client.connect().catch((err) => {
      globalThis.__mongoClientPromise = null;
      throw err;
    });
  }

  const client = await globalThis.__mongoClientPromise;
  const dbName = process.env.MONGODB_DB || DEFAULT_DB_NAME;
  return client.db(dbName);
}

/**
 * Helper to access the contact_messages collection.
 */
export async function getContactCollection() {
  const db = await getDb();
  return db.collection(CONTACT_COLLECTION);
}
