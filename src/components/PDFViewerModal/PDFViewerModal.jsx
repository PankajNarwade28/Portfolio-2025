import React, { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { useTheme } from "../ThemeProvider/ThemeProvider";
import "./PDFViewerModal.css";

/**
 * PDFViewerModal - A reusable, future-proof PDF viewer component
 * 
 * @param {boolean} isOpen - Controls modal visibility
 * @param {function} onClose - Callback when modal is closed
 * @param {string} pdfUrl - URL or path to the PDF file
 * @param {string} title - Title to display in modal header (optional)
 * @param {string} downloadFileName - Custom filename for downloads (optional)
 * @param {boolean} showPrint - Show/hide print button (default: true)
 * @param {boolean} showDownload - Show/hide download button (default: true)
 * @param {object} customStyles - Custom styles for the modal (optional)
 */
export const PDFViewerModal = ({ 
  isOpen, 
  onClose, 
  pdfUrl, 
  title = "PDF Viewer",
  downloadFileName = "document.pdf",
  showPrint = true,
  showDownload = true,
  customStyles = {}
}) => {
  const { theme } = useTheme();
  const viewerFrameRef = useRef(null);
  const [viewerType, setViewerType] = useState('google'); // 'google', 'native', or 'fallback'
  const [isLoading, setIsLoading] = useState(true);
  const [actionMessage, setActionMessage] = useState("");
  const normalizedPdfUrl = typeof pdfUrl === "string" ? pdfUrl.trim() : "";
  const hasValidPdfUrl = normalizedPdfUrl.length > 0;

  const getFullPdfUrl = useCallback(() => {
    if (!hasValidPdfUrl) {
      return "";
    }

    return /^https?:\/\//i.test(normalizedPdfUrl)
      ? normalizedPdfUrl
      : `${window.location.origin}${normalizedPdfUrl.startsWith('/') ? '' : '/'}${normalizedPdfUrl}`;
  }, [hasValidPdfUrl, normalizedPdfUrl]);

  const detectBestViewer = useCallback(() => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    
    // Always use native viewer for better mobile compatibility
    // Object tag with proper type works better than iframe on mobile
    if (isMobile || isIOS) {
      setViewerType('mobile'); // Mobile-optimized viewer
    } else {
      setViewerType('native'); // Desktop native viewer
    }
    
    setTimeout(() => setIsLoading(false), 500);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      // Detect best viewer method
      detectBestViewer();
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
      
      // Disable screenshot attempts
      const handleKeyDown = (e) => {
        // Prevent PrintScreen, Windows+Shift+S, Command+Shift+4, etc.
        if (
          e.key === 'PrintScreen' ||
          (e.metaKey && e.shiftKey && (e.key === '3' || e.key === '4' || e.key === '5')) ||
          (e.ctrlKey && e.shiftKey && e.key === 'S') ||
          (e.metaKey && e.shiftKey && e.key === 'S')
        ) {
          e.preventDefault();
          alert('Screenshots are disabled for certificate viewing');
          return false;
        }
      };

      const handleContextMenu = (e) => {
        e.preventDefault();
        return false;
      };

      // Add event listeners
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('contextmenu', handleContextMenu);

      return () => {
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('contextmenu', handleContextMenu);
      };
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, detectBestViewer]);

  const handleDownload = () => {
    if (!hasValidPdfUrl) return;

    setActionMessage("");
    const pdfUrl = getFullPdfUrl();

    fetch(pdfUrl, { mode: "cors", credentials: "omit" })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`PDF download failed with status ${response.status}`);
        }
        return response.blob();
      })
      .then((pdfBlob) => {
        const blobUrl = URL.createObjectURL(pdfBlob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = downloadFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
        setActionMessage("Download started.");
      })
      .catch(() => {
        const link = document.createElement("a");
        link.href = pdfUrl;
        link.download = downloadFileName;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setActionMessage(
          "Opened the PDF in a new tab. Use your browser's download control to save it.",
        );
      });
  };

  const handlePrint = () => {
    if (!hasValidPdfUrl) return;

    setActionMessage("");
    if (viewerFrameRef.current?.contentWindow) {
      try {
        viewerFrameRef.current.contentWindow.focus();
        viewerFrameRef.current.contentWindow.print();
        return;
      } catch {
        // Fall through to the browser's PDF tab when the embedded viewer blocks printing.
      }
    }

    const printWindow = window.open(getFullPdfUrl(), "_blank");
    if (printWindow) {
      printWindow.opener = null;
      printWindow.addEventListener(
        "load",
        () => {
          try {
            printWindow.print();
          } catch {
            setActionMessage(
              "The PDF opened in a new tab. Use your browser's print command there.",
            );
          }
        },
        { once: true },
      );
      setActionMessage("Opening the print dialog...");
    } else {
      setActionMessage(
        "Your browser blocked the print tab. Allow pop-ups and try again.",
      );
    }
  };

  const getPDFViewerUrl = () => {
    if (!hasValidPdfUrl) {
      return "";
    }

    const fullUrl = getFullPdfUrl();

    switch(viewerType) {
      case 'mobile':
        // Mobile-optimized parameters - toolbar=0 hides native toolbar
        return `${fullUrl}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`;
      case 'native':
        // Desktop parameters for better viewing
        return `${fullUrl}#toolbar=0&navpanes=0&scrollbar=1&view=FitH&zoom=page-fit`;
      default:
        return fullUrl;
    }
  };

  const viewerUrl = getPDFViewerUrl();

  if (!isOpen) return null;

  return createPortal(
    <div
      className="pdf-viewer-modal-overlay"
      data-theme={theme}
      onClick={onClose}
      style={customStyles.overlay}
    >
      <div
        className="pdf-viewer-modal-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdf-viewer-title"
        onClick={(e) => e.stopPropagation()}
        style={customStyles.container}
      >
        {/* Header */}
        <div className="pdf-viewer-modal-header" style={customStyles.header}>
          <div className="pdf-viewer-title-section">
            <h3 className="pdf-viewer-title" id="pdf-viewer-title">{title}</h3>
            <span className="pdf-viewer-device-badge">
              {viewerType === "mobile" ? "Mobile view" : "Built-in viewer"}
            </span>
          </div>
          
          <div className="pdf-viewer-actions">
            {showPrint && (
              <button 
                type="button"
                className="pdf-viewer-btn pdf-viewer-print-btn" 
                onClick={handlePrint} 
                title="Print PDF"
                aria-label="Print PDF"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 6 2 18 2 18 9"></polyline>
                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                  <rect x="6" y="14" width="12" height="8"></rect>
                </svg>
                <span>Print</span>
              </button>
            )}
            
            {showDownload && (
              <button 
                type="button"
                className="pdf-viewer-btn pdf-viewer-download-btn" 
                onClick={handleDownload} 
                title="Download PDF"
                aria-label="Download PDF"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <span>Download</span>
              </button>
            )}
            
            <button 
              type="button"
              className="pdf-viewer-btn pdf-viewer-close-btn" 
              onClick={onClose} 
              title="Close"
              aria-label="Close PDF Viewer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        {/* PDF Body */}
        <div className="pdf-viewer-modal-body" style={customStyles.body}>
          {isLoading && (
            <div className="pdf-viewer-loader">
              <div className="pdf-viewer-spinner"></div>
              <p>Loading PDF...</p>
            </div>
          )}

          {!hasValidPdfUrl ? (
            <div className="pdf-viewer-fallback">
              <p>PDF file is not available right now. Please try again in a moment.</p>
            </div>
          ) : viewerType === 'mobile' ? (
            <object
              data={viewerUrl}
              type="application/pdf"
              className="pdf-viewer-iframe"
              onLoad={() => setIsLoading(false)}
              style={{ opacity: isLoading ? 0 : 1 }}
            >
              <iframe
                ref={viewerFrameRef}
                src={viewerUrl}
                title={title}
                className="pdf-viewer-iframe"
                onLoad={() => setIsLoading(false)}
                style={{ opacity: isLoading ? 0 : 1 }}
              >
                <div className="pdf-viewer-fallback">
                  <p>Your browser doesn't support inline PDF viewing.</p>
                  <button onClick={handleDownload} className="pdf-viewer-download-btn">
                    Download PDF Instead
                  </button>
                </div>
              </iframe>
            </object>
          ) : (
            <iframe
              ref={viewerFrameRef}
              src={viewerUrl}
              title={title}
              className="pdf-viewer-iframe"
              onLoad={() => setIsLoading(false)}
              style={{ opacity: isLoading ? 0 : 1 }}
            />
          )}
        </div>

        {/* Footer Info */}
        <div className="pdf-viewer-footer">
          <span className="pdf-viewer-info">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
            Tip: Use Ctrl+P (Cmd+P on Mac) to print, or click the download button to save
          </span>
          {actionMessage && (
            <span className="pdf-viewer-action-message" role="status">
              {actionMessage}
            </span>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};
