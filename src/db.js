import { openDB } from 'idb';

const DB_NAME = 'cphi-form-db';
const STORE_NAME = 'leads';

export const initDB = async () => {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
      }
    },
  });
};

export const addLead = async (lead) => {
  const db = await initDB();
  return db.add(STORE_NAME, { ...lead, timestamp: new Date().toISOString() });
};

export const getAllLeads = async () => {
  const db = await initDB();
  return db.getAll(STORE_NAME);
};
