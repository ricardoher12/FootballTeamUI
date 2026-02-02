import { useState } from "react";

const columns = [
  "Rank",
  "Team",
  "Mascot",
  "Date Of Last Win",
  "Winning Percentage",
  "Wins",
  "Losses",
  "Ties",
  "Games"
];

export default function FilterBar({ onFilter }) {
  const [column, setColumn] = useState("Team");
  const [value, setValue] = useState("");

  const handleFilter = () => {
    onFilter(column, value);
  };

  const handleClear = () => {
    setValue("");
    onFilter(column, "");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap');

        .filter-bar {
          width: 100%;
          max-width: 1200px;
          margin-bottom: 24px;
          padding: 20px;
          background: #fafafa;
          border: 2px solid #0a0a0a;
          box-shadow: 4px 4px 0 #0a0a0a;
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

        .filter-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #666;
          margin-bottom: 12px;
          display: block;
        }

        .filter-controls {
          display: flex;
          gap: 10px;
          align-items: stretch;
          flex-wrap: wrap;
        }

        .filter-select {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          padding: 10px 36px 10px 14px;
          background: white;
          border: 2px solid #d4d4d4;
          color: #0a0a0a;
          cursor: pointer;
          outline: none;
          transition: all 150ms ease;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%230a0a0a' stroke-width='2' stroke-linecap='square'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 12px center;
          min-width: 200px;
        }

        .filter-select:hover,
        .filter-select:focus {
          border-color: #0a0a0a;
          box-shadow: 3px 3px 0 #0a0a0a;
          transform: translate(-1px, -1px);
        }

        .filter-input-wrapper {
          position: relative;
          flex: 1;
          min-width: 200px;
        }

        .filter-input {
          width: 100%;
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          padding: 10px 36px 10px 14px;
          background: white;
          border: 2px solid #d4d4d4;
          color: #0a0a0a;
          outline: none;
          transition: all 150ms ease;
        }

        .filter-input::placeholder {
          color: #999;
          font-style: italic;
        }

        .filter-input:hover,
        .filter-input:focus {
          border-color: #0a0a0a;
          box-shadow: 3px 3px 0 #0a0a0a;
          transform: translate(-1px, -1px);
        }

        .clear-input-btn {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          width: 18px;
          height: 18px;
          padding: 0;
          background: #0a0a0a;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          pointer-events: none;
          transition: all 120ms ease;
        }

        .filter-input:not(:placeholder-shown) ~ .clear-input-btn {
          opacity: 1;
          pointer-events: auto;
        }

        .clear-input-btn:hover {
          background: #ff3b30;
          transform: translateY(-50%) rotate(90deg);
        }

        .clear-input-btn svg {
          width: 8px;
          height: 8px;
          stroke: white;
          stroke-width: 2.5;
        }

        .filter-button {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          font-weight: 600;
          padding: 10px 24px;
          background: #0a0a0a;
          color: white;
          border: 2px solid #0a0a0a;
          cursor: pointer;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1);
          white-space: nowrap;
        }

        .filter-button:hover {
          background: white;
          color: #0a0a0a;
          box-shadow: 4px 4px 0 #0a0a0a;
          transform: translate(-2px, -2px);
        }

        .filter-button:active {
          box-shadow: 2px 2px 0 #0a0a0a;
          transform: translate(0, 0);
        }

        @media (max-width: 768px) {
          .filter-controls {
            flex-direction: column;
          }

          .filter-select,
          .filter-input-wrapper,
          .filter-button {
            width: 100%;
          }
        }
      `}</style>

      <div className="filter-bar">
        <label className="filter-label">Filter Records</label>
        <div className="filter-controls">
          <select 
            className="filter-select"
            value={column} 
            onChange={e => setColumn(e.target.value)}
          >
            {columns.map(c => (
              <option key={c} value={c.replaceAll(" ", "")}>
                {c}
              </option>
            ))}
          </select>

          <div className="filter-input-wrapper">
            <input
              className="filter-input"
              placeholder="Enter filter value..."
              value={value}
              onChange={e => setValue(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleFilter()}
            />
            <button 
              className="clear-input-btn"
              onClick={handleClear}
              aria-label="Clear filter"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <button 
            className="filter-button"
            onClick={handleFilter}
          >
            Filter
          </button>
        </div>
      </div>
    </>
  );
}