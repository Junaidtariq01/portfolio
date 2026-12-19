import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const options = {};

declare global {
  // Reuse the connection across Next.js hot reloads in development.
  // eslint-disable-next-line no-var
  var mongoClientPromise: Promise<MongoClient> | undefined;
}

export async function getMongoDatabase() {
  if (!uri) throw new Error("MONGODB_URI is not configured.");

  if (!global.mongoClientPromise) {
    const client = new MongoClient(uri, options);
    global.mongoClientPromise = client.connect();
  }

  const client = await global.mongoClientPromise;
  return client.db(process.env.MONGODB_DB || "portfolio");
}

export async function getMongoCollection() {
  return (await getMongoDatabase()).collection("projects");
}
