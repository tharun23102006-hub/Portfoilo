export interface StoredAchievementRecord {
  id: string;
  title: string;
  organization: string;
  date: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  fileKind: 'pdf' | 'image';
  blob: Blob;
  previewBlob?: Blob;
  createdAt: number;
}

const DB_NAME = 'portfolio_achievements_db';
const DB_VERSION = 2;
const STORE_NAME = 'achievements';

function openAchievementsDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB'));
  });
}

export async function loadUploadedAchievements(): Promise<StoredAchievementRecord[]> {
  try {
    const db = await openAchievementsDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = (req.result as StoredAchievementRecord[]) ?? [];
        rows.sort((a, b) => b.createdAt - a.createdAt);
        resolve(rows);
      };
      req.onerror = () => reject(req.error ?? new Error('Failed to read achievements'));
    });
  } catch {
    return [];
  }
}

export async function saveUploadedAchievementsBatch(
  records: StoredAchievementRecord[]
): Promise<boolean> {
  if (records.length === 0) return true;
  try {
    const db = await openAchievementsDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      for (const record of records) {
        store.put(record);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to save achievements'));
    });
    return true;
  } catch {
    return false;
  }
}

export async function deleteUploadedAchievement(id: string): Promise<boolean> {
  try {
    const db = await openAchievementsDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to delete achievement'));
    });
    return true;
  } catch {
    return false;
  }
}
