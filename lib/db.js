// lib/db.js
import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  throw new Error("❌ Please define the MONGO_URI in .env.local");
}

// Use globalThis to be portable across environments
let cached = globalThis._mongoose;
if (!cached) {
  cached = globalThis._mongoose = { conn: null, promise: null };
}

export async function connectDB() {
  if (cached.conn) {
    // return existing connection if present
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = (async () => {
      try {
        const m = await mongoose.connect(MONGO_URI, {
          // These options are harmless for modern mongoose; kept for compatibility.
          useNewUrlParser: true,
          useUnifiedTopology: true,
        });
        console.log("✅ MongoDB connected");
        return m;
      } catch (err) {
        // clear promise so future attempts can retry
        cached.promise = null;
        console.error("❌ MongoDB connection error:", err);
        throw err;
      }
    })();
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
