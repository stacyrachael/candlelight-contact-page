// db/database.js — flat-file JSON store via lowdb
import { join } from 'path';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';

const DB_PATH = join(process.cwd(), 'db', 'contacts.json');
const defaultData = {
  meta: { created: new Date().toISOString(), version: '1.0.0' },
  contacts: [],
};

let _db = null;

export async function getDb() {
  if (_db) return _db;
  const adapter = new JSONFile(DB_PATH);
  _db = new Low(adapter, defaultData);
  await _db.read();
  _db.data ||= defaultData;
  await _db.write();
  return _db;
}

export async function saveContact({ name, email, message }) {
  const db = await getDb();
  const record = {
    id:        `CK-${Date.now()}`,
    name:      name.trim(),
    email:     email.trim().toLowerCase(),
    message:   message.trim(),
    status:    'new',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  db.data.contacts.push(record);
  await db.write();
  return record;
}

export async function getAllContacts() {
  const db = await getDb();
  return [...db.data.contacts].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );
}

export async function getStats() {
  const db  = await getDb();
  const all = db.data.contacts;
  const counts = { new: 0, read: 0, replied: 0, archived: 0 };
  all.forEach(c => { if (counts[c.status] !== undefined) counts[c.status]++; });
  return { total: all.length, ...counts };
}