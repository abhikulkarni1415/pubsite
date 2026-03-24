import { downloadFile } from './fileStorage';

/**
 * PDF/File Download Handler
 * Handles downloading resources and redirecting to webinars
 */

export const generateDownloadPDF = (resourceData, formData) => {
  const {
    title = 'Resource',
    description = '',
    type = 'resource',
    authors = []
  } = resourceData;

  const {
    firstName = '',
    lastName = '',
    email = '',
    countryCode = '+1',
    phoneNumber = ''
  } = formData;

  // Create a simple HTML/text-based PDF content
  const content = `
================================================================================
                           RESOURCE DOWNLOAD RECEIPT
================================================================================

RESOURCE INFORMATION:
────────────────────────────────────────────────────────────────────────────────
Title:                  ${title}
Type:                   ${type.toUpperCase()}
Authors:                ${Array.isArray(authors) ? authors.join(', ') : 'Unknown'}
Description:            ${description}

────────────────────────────────────────────────────────────────────────────────

DOWNLOADED BY:
────────────────────────────────────────────────────────────────────────────────
First Name:             ${firstName}
Last Name:              ${lastName}
Email:                  ${email}
Phone Number:           ${countryCode} ${phoneNumber}
Download Date:          ${new Date().toLocaleString()}

────────────────────────────────────────────────────────────────────────────────

Thank you for downloading from LeadWisdom Solutions!

For more resources, visit: https://b2breports.example.com

================================================================================
`;

  // Create blob and download
  const blob = new Blob([content], { type: 'text/plain' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${title.replace(/\s+/g, '_')}_Receipt_${Date.now()}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

// Download actual resource file from IndexedDB
export const downloadResourceFile = async (resourceData) => {
  try {
    // Determine which file ID to use based on resource type
    let fileId = null;
    let fileName = null;

    if (resourceData.type === 'ebook' && resourceData.ebookFileId) {
      fileId = resourceData.ebookFileId;
      fileName = resourceData.ebookFileName;
    } else if (resourceData.type === 'whitepaper' && resourceData.pdfFileId) {
      fileId = resourceData.pdfFileId;
      fileName = resourceData.pdfFileName;
    } else if (resourceData.type === 'report' && resourceData.pdfFileId) {
      fileId = resourceData.pdfFileId;
      fileName = resourceData.pdfFileName;
    }

    if (fileId) {
      const success = await downloadFile(fileId, fileName);
      if (!success) {
        console.error('Failed to download file');
      }
    } else {
      console.warn('No file found for this resource');
    }
  } catch (error) {
    console.error('Error downloading file:', error);
  }
};

// Redirect to webinar link
export const redirectToWebinar = (resourceData) => {
  const { webinarType, recordedLink, registrationLink } = resourceData;

  if (webinarType === 'recorded' && recordedLink) {
    window.open(recordedLink, '_blank');
  } else if (webinarType === 'upcoming' && registrationLink) {
    window.open(registrationLink, '_blank');
  } else {
    alert('Webinar link not available');
  }
};

// Alternative using jsPDF (if you install it later)
export const generateDownloadPDFAdvanced = async (resourceData, formData) => {
  // This is a placeholder for when you install jsPDF
  // import jsPDF from 'jspdf';
  // const doc = new jsPDF();
  // ... add content to doc
  // doc.save('filename.pdf');
};
