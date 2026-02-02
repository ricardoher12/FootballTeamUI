import { useState } from "react";
import { uploadCsv, filterRecords } from "./api";
import UploadForm from "./components/UploadForm";
import ErrorsTable from "./components/ErrorsTable";
import RecordsTable from "./components/RecordsTable";
import FilterBar from "./components/FilterBar";

export default function App() {
  const [records, setRecords] = useState([]);
  const [errors, setErrors] = useState([]);
  const [summary, setSummary] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [filterSearch, setFilterSearch] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  async function handleUpload(file) {
    setSelectedFile(file);
  }

  async function handleSearch() {
    if (!selectedFile) {
      alert("Please select a CSV file first");
      return;
    }

    try {
      setIsSearching(true);
      setFilterSearch(false);
      const result = await uploadCsv(selectedFile);
      setRecords(result.records);
      setErrors(result.errors);
      setSummary({ inserted: result.inserted, failed: result.failed });
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSearching(false);
    }
  }

  async function handleFilter(column, value) {
    try {
      setFilterSearch(true);
      const result = await filterRecords(column, value);
      setRecords(result);
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: 'JetBrains Mono', monospace;
          background: #f5f5f5;
          color: #0a0a0a;
          min-height: 100vh;
        }

        .app {
          max-width: 1400px;
          margin: 0 auto;
          padding: 48px 24px;
        }

        .app-header {
          margin-bottom: 48px;
          border-bottom: 4px solid #0a0a0a;
          padding-bottom: 24px;
        }

        .app-title {
          font-size: 32px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: -0.03em;
          color: #0a0a0a;
          margin-bottom: 8px;
        }

        .app-subtitle {
          font-size: 14px;
          color: #666;
          font-weight: 400;
          letter-spacing: 0.02em;
        }

        .upload-section {
          background: white;
          border: 2px solid #0a0a0a;
          padding: 32px;
          margin-bottom: 48px;
          box-shadow: 8px 8px 0 #0a0a0a;
        }

        .upload-section-title {
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #0a0a0a;
          margin-bottom: 20px;
        }

        .upload-controls {
          display: flex;
          gap: 12px;
          align-items: flex-end;
          flex-wrap: wrap;
        }

        .upload-controls > *:first-child {
          flex: 1;
          min-width: 280px;
        }

        .search-button {
          font-family: 'JetBrains Mono', monospace;
          font-size: 14px;
          font-weight: 600;
          padding: 14px 32px;
          background: #0a0a0a;
          color: white;
          border: 2px solid #0a0a0a;
          cursor: pointer;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1);
          white-space: nowrap;
          position: relative;
        }

        .search-button:disabled {
          background: #d4d4d4;
          border-color: #d4d4d4;
          color: #999;
          cursor: not-allowed;
        }

        .search-button:not(:disabled):hover {
          background: white;
          color: #0a0a0a;
          box-shadow: 6px 6px 0 #0a0a0a;
          transform: translate(-3px, -3px);
        }

        .search-button:not(:disabled):active {
          box-shadow: 3px 3px 0 #0a0a0a;
          transform: translate(0, 0);
        }

        .search-button.searching::after {
          content: '';
          position: absolute;
          width: 14px;
          height: 14px;
          border: 2px solid white;
          border-top-color: transparent;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
        }

        @keyframes spin {
          to { transform: translateY(-50%) rotate(360deg); }
        }

        .summary-bar {
          background: #0a0a0a;
          color: white;
          padding: 16px 24px;
          margin-bottom: 48px;
          border: 2px solid #0a0a0a;
          box-shadow: 6px 6px 0 #0a0a0a;
          display: flex;
          gap: 32px;
          align-items: center;
          flex-wrap: wrap;
          animation: slideDown 250ms cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .summary-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .summary-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #999;
        }

        .summary-value {
          font-size: 18px;
          font-weight: 700;
        }

        .summary-value.success {
          color: #4ade80;
        }

        .summary-value.error {
          color: #ff3b30;
        }

        .divider {
          width: 100%;
          height: 3px;
          background: #0a0a0a;
          margin: 48px 0;
          position: relative;
        }

        .divider::before {
          content: '';
          position: absolute;
          width: 40px;
          height: 3px;
          background: #0a0a0a;
          top: -8px;
          left: 0;
        }

        .divider::after {
          content: '';
          position: absolute;
          width: 40px;
          height: 3px;
          background: #0a0a0a;
          top: 8px;
          left: 0;
        }

        .results-section {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        @media (max-width: 768px) {
          .app {
            padding: 24px 16px;
          }

          .app-title {
            font-size: 24px;
          }

          .upload-section {
            padding: 20px;
          }

          .upload-controls {
            flex-direction: column;
            align-items: stretch;
          }

          .upload-controls > *:first-child {
            min-width: 100%;
          }

          .search-button {
            width: 100%;
          }

          .summary-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
        }
      `}</style>

      <div className="app">
        {/* Header */}
        <header className="app-header">
          <h1 className="app-title">CSV Upload Tool</h1>
          <p className="app-subtitle">Upload and analyze team data with real-time validation</p>
        </header>

        {/* Upload Section */}
        <div className="upload-section">
          <h2 className="upload-section-title">Step 1: Select & Upload CSV File</h2>
          <div className="upload-controls">
            <UploadForm onUpload={handleUpload} />
            <button 
              className={`search-button ${isSearching ? 'searching' : ''}`}
              onClick={handleSearch}
              disabled={!selectedFile || isSearching}
            >
              {isSearching ? 'Processing...' : 'Search'}
            </button>
          </div>
        </div>

        {/* Summary Bar */}
        {summary && (
          <div className="summary-bar">
            <div className="summary-item">
              <span className="summary-label">Inserted</span>
              <span className="summary-value success">{summary.inserted}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Failed</span>
              <span className="summary-value error">{summary.failed}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Total</span>
              <span className="summary-value">{summary.inserted + summary.failed}</span>
            </div>
          </div>
        )}

        {/* Errors Table */}
        <ErrorsTable errors={errors} />

        {/* Divider */}
        {errors.length > 0 && records.length > 0 && (
          <div className="divider" />
        )}

        {/* Results Section */}
        <div className="results-section">
          {(records.length > 0 || filterSearch) && (
            <FilterBar onFilter={handleFilter} />
          )}

          {records.length > 0 && (
            <RecordsTable records={records} />
          )}
        </div>
      </div>
    </>
  );
}