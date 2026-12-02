import { MongoClient } from "mongodb";
import { TESTIMONIALS } from "@/data/siteData";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error(
    "Missing MONGODB_URI environment variable. Add it to .env.local before starting the server."
  );
}

const options = {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 8000,
};

let clientPromise;

if (process.env.NODE_ENV === "development") {
  if (!globalThis._mongoClientPromise) {
    const client = new MongoClient(uri, options);
    globalThis._mongoClientPromise = client.connect();
  }
  clientPromise = globalThis._mongoClientPromise;
} else {
  const client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

let indexesEnsured = false;
let reviewsSeeded = false;

export function parseNumericAmount(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.max(0, Math.round(value));
  }
  const cleaned = String(value ?? "").replace(/[^0-9.]/g, "");
  if (!cleaned) return 0;
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? Math.max(0, Math.round(parsed)) : 0;
}

export async function getLeadsCollection() {
  const client = await clientPromise;
  const db = client.db("transvrelocation");
  const collection = db.collection("leads");

  if (!indexesEnsured) {
    indexesEnsured = true;
    collection
      .createIndexes([
        { key: { createdAt: -1 } },
        { key: { updatedAt: -1 } },
        { key: { status: 1, createdAt: -1 } },
        { key: { adChannel: 1, createdAt: -1 } },
        { key: { serviceType: 1, createdAt: -1 } },
        { key: { priority: 1, createdAt: -1 } },
        { key: { referenceId: 1 }, unique: true },
        { key: { phone: 1 } },
      ])
      .catch(() => {
        // Non-fatal if index already exists or creation races on cold start
        indexesEnsured = false;
      });
  }

  return collection;
}

export async function getReviewsCollection() {
  const client = await clientPromise;
  const db = client.db("transvrelocation");
  const collection = db.collection("reviews");

  if (!reviewsSeeded) {
    const existingCount = await collection.countDocuments({});
    if (existingCount === 0) {
      const now = Date.now();
      const seedDocs = TESTIMONIALS.map((item, index) => ({
        legacyId: item.id,
        name: item.name,
        role: item.role,
        service: item.service,
        route: item.route,
        rating: item.rating,
        verifiedVia: item.verifiedVia,
        date: item.date,
        quote: item.quote,
        isPublished: true,
        isSeeded: true,
        createdAt: new Date(now - index * 60000),
        updatedAt: new Date(now - index * 60000),
      }));
      await collection.insertMany(seedDocs);
    }
    collection.createIndex({ createdAt: -1 }).catch(() => {});
    reviewsSeeded = true;
  }

  return collection;
}
