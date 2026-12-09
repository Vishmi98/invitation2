import { MongoClient, type Db } from "mongodb";

/**
 * One MongoDB connection per server process, shared by the proxy and the server actions.
 * It is kept on globalThis so `next dev` reloads reuse it instead of opening a new one each time.
 */
const cache = globalThis as typeof globalThis & { __weddingMongo?: Promise<MongoClient> };

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set. Add it to .env.local (see README, Private templates).");

  if (!cache.__weddingMongo) {
    cache.__weddingMongo = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect().catch((error: unknown) => {
      // Let the next request try again instead of keeping a failed connection forever.
      cache.__weddingMongo = undefined;
      throw error;
    });
  }
  const client = await cache.__weddingMongo;
  return client.db(process.env.MONGODB_DB || "wedding_invitations");
}
