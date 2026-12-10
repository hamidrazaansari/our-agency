import "server-only";
import dns from "node:dns";
import { MongoClient, type Db } from "mongodb";

/** One shared MongoClient per server process (reused across hot reloads in dev). */
const g = globalThis as unknown as { _mongo?: Promise<MongoClient> };

export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  if (!g._mongo) {
    g._mongo = connect(uri).catch((err) => {
      g._mongo = undefined;
      throw err;
    });
  }
  const client = await g._mongo;
  return client.db(process.env.MONGODB_DB || undefined);
}

/**
 * Some local networks (common on Windows) refuse the SRV lookup that mongodb+srv:// needs.
 * If that happens, retry once using public DNS resolvers.
 */
async function connect(uri: string): Promise<MongoClient> {
  try {
    return await new MongoClient(uri).connect();
  } catch (err) {
    if (!String((err as Error)?.message).includes("querySrv")) throw err;
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
    return await new MongoClient(uri).connect();
  }
}

export type Submission = {
  intent: string;
  services: string[];
  name: string;
  email: string;
  company: string;
  message: string;
  createdAt: Date;
  ip?: string;
  userAgent?: string;
};

export type AdminUser = {
  email: string;
  name: string;
  passwordHash: string;
  createdAt: Date;
};
