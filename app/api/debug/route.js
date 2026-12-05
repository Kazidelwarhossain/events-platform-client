import { MongoClient } from "mongodb";

export async function GET() {
  const uri = process.env.MONGODB_URI;
  const info = {
    hasUri: !!uri,
    uriStart: uri ? uri.slice(0, 14) : null,
    hasSecret: !!process.env.BETTER_AUTH_SECRET,
    authUrl: process.env.BETTER_AUTH_URL || null,
  };

  try {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    await client.connect();
    await client.db("eventsDB").command({ ping: 1 });
    await client.close();
    return Response.json({ ...info, mongo: "connected" });
  } catch (e) {
    return Response.json({ ...info, mongo: "failed", error: e.message });
  }
}