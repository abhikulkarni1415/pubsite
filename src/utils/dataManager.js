/**
 * Data Manager - Handles local and Firebase storage
 * Currently uses localStorage for testing, ready to migrate to Firebase
 */

const STORAGE_KEYS = {
  EBOOKS: 'b2breports_ebooks',
  WEBINARS: 'b2breports_webinars',
  WHITEPAPERS: 'b2breports_whitepapers',
  REPORTS: 'b2breports_reports'
};

// Initialize localStorage if empty
const initializeStorage = () => {
  Object.values(STORAGE_KEYS).forEach(key => {
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify([]));
    }
  });
};

// ========== EBOOKS ==========
export const addEbook = (ebookData) => {
  try {
    const ebooks = JSON.parse(localStorage.getItem(STORAGE_KEYS.EBOOKS) || '[]');
    const newEbook = {
      id: Date.now(),
      ...ebookData,
      createdAt: new Date().toISOString(),
      type: 'ebook'
    };
    ebooks.push(newEbook);
    localStorage.setItem(STORAGE_KEYS.EBOOKS, JSON.stringify(ebooks));
    return { success: true, data: newEbook };
  } catch (error) {
    console.error('Error adding ebook:', error);
    return { success: false, error: error.message };
  }
};

export const getEbooks = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.EBOOKS) || '[]');
  } catch (error) {
    console.error('Error fetching ebooks:', error);
    return [];
  }
};

export const deleteEbook = (id) => {
  try {
    const ebooks = JSON.parse(localStorage.getItem(STORAGE_KEYS.EBOOKS) || '[]');
    const filtered = ebooks.filter(e => e.id !== id);
    localStorage.setItem(STORAGE_KEYS.EBOOKS, JSON.stringify(filtered));
    return { success: true };
  } catch (error) {
    console.error('Error deleting ebook:', error);
    return { success: false, error: error.message };
  }
};

// ========== WEBINARS ==========
export const addWebinar = (webinarData) => {
  try {
    const webinars = JSON.parse(localStorage.getItem(STORAGE_KEYS.WEBINARS) || '[]');
    const newWebinar = {
      id: Date.now(),
      ...webinarData,
      createdAt: new Date().toISOString(),
      type: 'webinar'
    };
    webinars.push(newWebinar);
    localStorage.setItem(STORAGE_KEYS.WEBINARS, JSON.stringify(webinars));
    return { success: true, data: newWebinar };
  } catch (error) {
    console.error('Error adding webinar:', error);
    return { success: false, error: error.message };
  }
};

export const getWebinars = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.WEBINARS) || '[]');
  } catch (error) {
    console.error('Error fetching webinars:', error);
    return [];
  }
};

export const deleteWebinar = (id) => {
  try {
    const webinars = JSON.parse(localStorage.getItem(STORAGE_KEYS.WEBINARS) || '[]');
    const filtered = webinars.filter(w => w.id !== id);
    localStorage.setItem(STORAGE_KEYS.WEBINARS, JSON.stringify(filtered));
    return { success: true };
  } catch (error) {
    console.error('Error deleting webinar:', error);
    return { success: false, error: error.message };
  }
};

// ========== WHITEPAPERS ==========
export const addWhitepaper = (whitepaperData) => {
  try {
    const whitepapers = JSON.parse(localStorage.getItem(STORAGE_KEYS.WHITEPAPERS) || '[]');
    const newWhitepaper = {
      id: Date.now(),
      ...whitepaperData,
      createdAt: new Date().toISOString(),
      type: 'whitepaper'
    };
    whitepapers.push(newWhitepaper);
    localStorage.setItem(STORAGE_KEYS.WHITEPAPERS, JSON.stringify(whitepapers));
    return { success: true, data: newWhitepaper };
  } catch (error) {
    console.error('Error adding whitepaper:', error);
    return { success: false, error: error.message };
  }
};

export const getWhitepapers = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.WHITEPAPERS) || '[]');
  } catch (error) {
    console.error('Error fetching whitepapers:', error);
    return [];
  }
};

export const deleteWhitepaper = (id) => {
  try {
    const whitepapers = JSON.parse(localStorage.getItem(STORAGE_KEYS.WHITEPAPERS) || '[]');
    const filtered = whitepapers.filter(w => w.id !== id);
    localStorage.setItem(STORAGE_KEYS.WHITEPAPERS, JSON.stringify(filtered));
    return { success: true };
  } catch (error) {
    console.error('Error deleting whitepaper:', error);
    return { success: false, error: error.message };
  }
};

// ========== REPORTS ==========
export const addReport = (reportData) => {
  try {
    const reports = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTS) || '[]');
    const newReport = {
      id: Date.now(),
      ...reportData,
      createdAt: new Date().toISOString(),
      type: 'report'
    };
    reports.push(newReport);
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));
    return { success: true, data: newReport };
  } catch (error) {
    console.error('Error adding report:', error);
    return { success: false, error: error.message };
  }
};

export const getReports = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTS) || '[]');
  } catch (error) {
    console.error('Error fetching reports:', error);
    return [];
  }
};

export const deleteReport = (id) => {
  try {
    const reports = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTS) || '[]');
    const filtered = reports.filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(filtered));
    return { success: true };
  } catch (error) {
    console.error('Error deleting report:', error);
    return { success: false, error: error.message };
  }
};

// ========== COMBINED DATA ==========
export const getAllPublishedContent = () => {
  return [
    ...getEbooks(),
    ...getWebinars(),
    ...getWhitepapers(),
    ...getReports()
  ];
};

export const getContentByType = (type) => {
  const typeMap = {
    ebook: getEbooks,
    webinar: getWebinars,
    whitepaper: getWhitepapers,
    report: getReports
  };
  return typeMap[type]?.() || [];
};

// Initialize on module load
initializeStorage();
