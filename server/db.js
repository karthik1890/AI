const { MongoClient } = require('mongodb');
let client, db;
async function connectDB() {
  if (db) return db;
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is missing. Add it to your .env file.');
  client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();
  db = client.db(process.env.DB_NAME || 'ai_learn');
  await db.collection('users').createIndex({ email: 1 }, { unique: true });
  await db.collection('activities').createIndex({ userId: 1, createdAt: -1 });
  return db;
}
function getDB() { if (!db) throw new Error('Database is not connected'); return db; }
module.exports = { connectDB, getDB };
