/**
 * Time Formatter Utility
 * Converts timestamps to human-readable formats
 */

export const formatTimeAgo = (isoString) => {
  if (!isoString) return 'Just now';
  
  const date = new Date(isoString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  if (seconds < 60) return 'Just now';
  if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60);
    return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;
  }
  if (seconds < 86400) {
    const hours = Math.floor(seconds / 3600);
    return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
  }
  if (seconds < 604800) {
    const days = Math.floor(seconds / 86400);
    return `${days} ${days === 1 ? 'day' : 'days'} ago`;
  }

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const formatPublishDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const formatDate = (isoString) => {
  if (!isoString) return '';
  
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const getResourceTypeIcon = (type) => {
  const icons = {
    ebook: '📖',
    whitepaper: '📄',
    report: '📊',
    webinar: '🎥'
  };
  return icons[type] || '📦';
};

export const getResourceTypeLabel = (type) => {
  const labels = {
    ebook: 'E-Book',
    whitepaper: 'Whitepaper',
    report: 'Report',
    webinar: 'Webinar'
  };
  return labels[type] || type;
};
