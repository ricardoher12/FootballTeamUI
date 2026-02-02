import { useRef, useState } from "react";

export default function UploadForm({ onUpload }) {
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onUpload(file);
    }
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setFileName("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap');
        
        .upload-container {
          position: relative;
          width: 100%;
          max-width: 480px;
        }

        .upload-input {
          width: 100%;
          padding: 14px 48px 14px 16px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          color: ${fileName ? '#0a0a0a' : '#999'};
          background: ${fileName ? '#f5f5f5' : '#fafafa'};
          border: 2px solid ${fileName ? '#0a0a0a' : '#d4d4d4'};
          border-radius: 0;
          outline: none;
          cursor: pointer;
          transition: all 180ms cubic-bezier(0.4, 0, 0.2, 1);
          letter-spacing: -0.01em;
          box-shadow: ${fileName ? '4px 4px 0 #0a0a0a' : 'none'};
          transform: ${fileName ? 'translate(-2px, -2px)' : 'translate(0, 0)'};
        }

        .upload-input:hover {
          border-color: #0a0a0a;
          background: #f5f5f5;
          box-shadow: 4px 4px 0 #0a0a0a;
          transform: translate(-2px, -2px);
        }

        .upload-input:active {
          box-shadow: 2px 2px 0 #0a0a0a;
          transform: translate(0, 0);
        }

        .upload-input::placeholder {
          color: #999;
          font-style: italic;
        }

        .file-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          width: 18px;
          height: 18px;
          pointer-events: none;
          opacity: ${fileName ? '1' : '0.4'};
          transition: opacity 180ms ease;
        }

        .clear-btn {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          width: 20px;
          height: 20px;
          padding: 0;
          background: #0a0a0a;
          border: none;
          cursor: pointer;
          display: ${fileName ? 'flex' : 'none'};
          align-items: center;
          justify-content: center;
          transition: all 120ms ease;
        }

        .clear-btn:hover {
          background: #ff3b30;
          transform: translateY(-50%) rotate(90deg);
        }

        .clear-btn svg {
          width: 10px;
          height: 10px;
          stroke: white;
          stroke-width: 2.5;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-50%) translateX(4px);
          }
          to {
            opacity: 1;
            transform: translateY(-50%) translateX(0);
          }
        }

        .clear-btn {
          animation: slideIn 200ms cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>

      <div className="upload-container">
        {/* File icon */}
        <svg 
          className="file-icon" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
          <polyline points="13 2 13 9 20 9"/>
        </svg>

        {/* Text input (read-only, triggers file picker) */}
        <input
          type="text"
          className="upload-input"
          placeholder="Select CSV file..."
          value={fileName}
          readOnly
          onClick={() => fileInputRef.current?.click()}
        />

        {/* Clear button */}
        <button 
          className="clear-btn" 
          onClick={handleClear}
          aria-label="Clear file"
        >
          <svg viewBox="0 0 24 24" fill="none">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        {/* Hidden native file input */}
        <input
          type="file"
          accept=".csv"
          hidden
          ref={fileInputRef}
          onChange={handleFileChange}
        />
      </div>
    </>
  );
}