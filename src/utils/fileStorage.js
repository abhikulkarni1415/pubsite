/**
 * File Storage Manager - Uses IndexedDB to store actual file blobs
 * Perfect for testing phase before Firebase Storage migration
 */

const DB_NAME = 'b2breportsDB';
const DB_VERSION = 1;
const STORE_NAME = 'files';

let db = null;

// Initialize IndexedDB
export const initFileDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = event.target.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
  });
};

// Save file to IndexedDB
export const saveFile = async (fileId, file) => {
  if (!db) await initFileDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    const fileData = {
      id: fileId,
      blob: file,
      name: file.name,
      type: file.type,
      size: file.size,
      createdAt: new Date().toISOString()
    };

    const request = store.put(fileData);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(fileData);
  });
};

// Get file from IndexedDB
export const getFile = async (fileId) => {
  if (!db) await initFileDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(fileId);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
};

// Delete file from IndexedDB
export const deleteFile = async (fileId) => {
  if (!db) await initFileDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(fileId);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(true);
  });
};

// Download file (create blob URL and trigger download)
export const downloadFile = async (fileId, fileName) => {
  try {
    const fileData = await getFile(fileId);
    if (!fileData) {
      console.error('File not found:', fileId);
      return false;
    }

    const url = URL.createObjectURL(fileData.blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName || fileData.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error('Error downloading file:', error);
    return false;
  }
};

// Get file blob directly
export const getFileBlob = async (fileId) => {
  try {
    const fileData = await getFile(fileId);
    return fileData ? fileData.blob : null;
  } catch (error) {
    console.error('Error getting file blob:', error);
    return null;
  }
};

// Get blob URL for displaying images or media
export const getBlobUrl = async (fileId) => {
  try {
    const blob = await getFileBlob(fileId);
    if (!blob) return null;
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error('Error creating blob URL:', error);
    return null;
  }
};

// Clear all files (for testing/cleanup)
export const clearAllFiles = async () => {
  if (!db) await initFileDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.clear();

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(true);
  });
};
