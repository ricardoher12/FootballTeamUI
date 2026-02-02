import { useState } from "react";

export default function ErrorsTable({ errors }) {
  const [expandedRows, setExpandedRows] = useState(new Set());

  if (!errors?.length) return null;

  const toggleRow = (index) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedRows(newExpanded);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');

        .errors-section {
          width: 100%;
          max-width: 1200px;
          margin-top: 48px;
          animation: slideUp 300ms cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .errors-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          padding-bottom: 12px;
          border-bottom: 3px solid #ff3b30;
        }

        .errors-title {
          font-family: 'JetBrains Mono', monospace;
          font-size: 18px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #ff3b30;
          margin: 0;
          text-transform: uppercase;
        }

        .errors-count {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          font-weight: 500;
          color: #ff3b30;
          background: #fff5f5;
          padding: 4px 10px;
          border: 2px solid #ffcccb;
        }

        .errors-table-wrapper {
          overflow-x: auto;
          border: 2px solid #ff3b30;
          box-shadow: 6px 6px 0 #ff3b30;
        }

        .errors-table {
          width: 100%;
          border-collapse: collapse;
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          background: white;
        }

        .errors-table thead {
          background: #ff3b30;
          color: white;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .errors-table th {
          padding: 12px 16px;
          text-align: left;
          font-weight: 600;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          font-size: 11px;
          border-right: 1px solid #ff6b61;
          white-space: nowrap;
        }

        .errors-table th:last-child {
          border-right: none;
        }

        .errors-table tbody tr {
          border-bottom: 1px solid #ffe0e0;
          transition: all 120ms ease;
        }

        .errors-table tbody tr:hover {
          background: #fff5f5;
          transform: translateX(2px);
          box-shadow: inset 4px 0 0 #ff3b30;
        }

        .errors-table tbody tr:last-child {
          border-bottom: none;
        }

        .errors-table td {
          padding: 12px 16px;
          color: #0a0a0a;
          border-right: 1px solid #fff0f0;
        }

        .errors-table td:last-child {
          border-right: none;
        }

        .errors-table td:nth-child(1) {
          font-weight: 600;
          color: #ff3b30;
          text-align: center;
          width: 100px;
        }

        .errors-table td:nth-child(2) {
          max-width: 400px;
        }

        .errors-table td:nth-child(3) {
          color: #d32f2f;
          font-weight: 500;
        }

        .row-toggle {
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          user-select: none;
        }

        .row-toggle-icon {
          width: 14px;
          height: 14px;
          border: 2px solid #0a0a0a;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 150ms ease;
        }

        .row-toggle:hover .row-toggle-icon {
          background: #0a0a0a;
          box-shadow: 2px 2px 0 #0a0a0a;
          transform: translate(-1px, -1px);
        }

        .row-toggle-icon svg {
          width: 8px;
          height: 8px;
          stroke: #0a0a0a;
          stroke-width: 2.5;
          transition: transform 200ms ease;
        }

        .row-toggle:hover .row-toggle-icon svg {
          stroke: white;
        }

        .row-toggle-icon.expanded svg {
          transform: rotate(90deg);
        }

        .row-preview {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          color: #666;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .row-expanded {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          background: #f5f5f5;
          border: 2px solid #d4d4d4;
          padding: 12px;
          margin-top: 8px;
          white-space: pre-wrap;
          word-break: break-all;
          color: #0a0a0a;
          max-height: 200px;
          overflow-y: auto;
        }

        @media (max-width: 768px) {
          .errors-table {
            font-size: 11px;
          }
          
          .errors-table th,
          .errors-table td {
            padding: 10px 12px;
          }

          .errors-table td:nth-child(2) {
            max-width: 200px;
          }
        }
      `}</style>

      <div className="errors-section">
        <div className="errors-header">
          <h3 className="errors-title">Errors</h3>
          <span className="errors-count">
            {errors.length} {errors.length === 1 ? 'error' : 'errors'}
          </span>
        </div>

        <div className="errors-table-wrapper">
          <table className="errors-table">
            <thead>
              <tr>
                <th>Row #</th>
                <th>Row Data</th>
                <th>Error Message</th>
              </tr>
            </thead>
            <tbody>
              {errors.map((e, i) => {
                const isExpanded = expandedRows.has(i);
                const rowJson = JSON.stringify(e.row, null, 2);
                const rowPreview = JSON.stringify(e.row);

                return (
                  <tr key={i}>
                    <td>{e.rowNumber}</td>
                    <td>
                      <div 
                        className="row-toggle"
                        onClick={() => toggleRow(i)}
                      >
                        <div className={`row-toggle-icon ${isExpanded ? 'expanded' : ''}`}>
                          <svg viewBox="0 0 24 24" fill="none">
                            <polyline points="9 18 15 12 9 6"/>
                          </svg>
                        </div>
                        {!isExpanded && (
                          <span className="row-preview">{rowPreview}</span>
                        )}
                      </div>
                      {isExpanded && (
                        <pre className="row-expanded">{rowJson}</pre>
                      )}
                    </td>
                    <td>{e.error}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}