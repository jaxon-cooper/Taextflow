import { MongoClient, Db } from 'mongodb';

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = 'textflow';

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI environment variable is not set');
}

async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  const client = new MongoClient(MONGODB_URI);
  await client.connect();

  const db = client.db(DB_NAME);

  // Create indexes
  await Promise.all([
    db.collection('users').createIndex({ email: 1 }, { unique: true }),
    db.collection('users').createIndex({ organizationId: 1 }),
    db.collection('organizations').createIndex({ adminId: 1 }, { unique: true }),
    db.collection('contacts').createIndex({ adminId: 1, phoneNumber: 1 }),
    db.collection('messages').createIndex({ contactId: 1, timestamp: 1 }),
    db.collection('messages').createIndex({ senderMemberId: 1 }),
    db.collection('numbers').createIndex({ adminId: 1 }),
    db.collection('numbers').createIndex({ assignedToMemberId: 1 }),
  ]);

  cachedClient = client;
  cachedDb = db;

  return { client, db };
}

export async function getDatabase() {
  const { db } = await connectToDatabase();
  return db;
}

export async function closeDatabase() {
  if (cachedClient) {
    await cachedClient.close();
    cachedClient = null;
    cachedDb = null;
  }
}
