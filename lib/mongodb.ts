import { MongoClient, type Db } from "mongodb";
import mongoose, { type Mongoose } from "mongoose";

/**
 * One MongoDB connection per server process, shared by the proxy and the server actions.
 * It is kept on globalThis so `next dev` reloads reuse it instead of opening a new one each time.
 */
const cache = globalThis as typeof globalThis & {
  __weddingMongo?: Promise<MongoClient>;
  __weddingMongoose?: Promise<Mongoose>;
};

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

/**
 * Mongoose maintains its own connection pool, so Mongoose models must use a
 * Mongoose connection rather than the native MongoClient returned by getDb().
 */
export async function connectMongoose(): Promise<Mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set. Add it to .env.local (see README, Private templates).");

  if (!cache.__weddingMongoose) {
    cache.__weddingMongoose = mongoose
      .connect(uri, {
        dbName: process.env.MONGODB_DB || "wedding_invitations",
        serverSelectionTimeoutMS: 5000,
      })
      .catch((error: unknown) => {
        cache.__weddingMongoose = undefined;
        throw error;
      });
  }

  return cache.__weddingMongoose;
}
