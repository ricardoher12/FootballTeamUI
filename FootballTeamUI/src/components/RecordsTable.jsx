export default function RecordsTable({ records }) {
  if (!records?.length) return null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');

        .records-section {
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

        .records-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          padding-bottom: 12px;
          border-bottom: 3px solid #0a0a0a;
        }

        .records-title {
          font-family: 'JetBrains Mono', monospace;
          font-size: 18px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #0a0a0a;
          margin: 0;
          text-transform: uppercase;
        }

        .records-count {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          font-weight: 500;
          color: #666;
          background: #f5f5f5;
          padding: 4px 10px;
          border: 2px solid #d4d4d4;
        }

        .table-wrapper {
          overflow-x: auto;
          border: 2px solid #0a0a0a;
          box-shadow: 6px 6px 0 #0a0a0a;
        }

        .records-table {
          width: 100%;
          border-collapse: collapse;
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          background: white;
        }

        .records-table thead {
          background: #0a0a0a;
          color: white;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .records-table th {
          padding: 12px 16px;
          text-align: left;
          font-weight: 600;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          font-size: 11px;
          border-right: 1px solid #333;
          white-space: nowrap;
        }

        .records-table th:last-child {
          border-right: none;
        }

        .records-table tbody tr {
          border-bottom: 1px solid #e0e0e0;
          transition: all 120ms ease;
        }

        .records-table tbody tr:hover {
          background: #f5f5f5;
          transform: translateX(2px);
          box-shadow: inset 4px 0 0 #0a0a0a;
        }

        .records-table tbody tr:last-child {
          border-bottom: none;
        }

        .records-table td {
          padding: 12px 16px;
          color: #0a0a0a;
          border-right: 1px solid #f0f0f0;
          white-space: nowrap;
        }

        .records-table td:last-child {
          border-right: none;
        }

        .records-table td:nth-child(1) {
          font-weight: 600;
          color: #666;
        }

        .records-table td:nth-child(2) {
          font-weight: 600;
        }

        .records-table td:nth-child(5) {
          font-variant-numeric: tabular-nums;
          color: #0066cc;
          font-weight: 500;
        }

        .records-table td:nth-child(6),
        .records-table td:nth-child(7),
        .records-table td:nth-child(8),
        .records-table td:nth-child(9) {
          font-variant-numeric: tabular-nums;
          text-align: center;
        }

        @media (max-width: 768px) {
          .records-table {
            font-size: 11px;
          }
          
          .records-table th,
          .records-table td {
            padding: 10px 12px;
          }
        }
      `}</style>

      <div className="records-section">
        <div className="records-header">
          <h3 className="records-title">Records</h3>
          <span className="records-count">
            {records.length} {records.length === 1 ? 'record' : 'records'}
          </span>
        </div>

        <div className="table-wrapper">
          <table className="records-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Team</th>
                <th>Mascot</th>
                <th>Date Of Last Win</th>
                <th>Win %</th>
                <th>Wins</th>
                <th>Losses</th>
                <th>Ties</th>
                <th>Games</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.id}>
                  <td>{r.rank}</td>
                  <td>{r.team}</td>
                  <td>{r.mascot}</td>
                  <td>{r.dateOfLastWin}</td>
                  <td>{Number(r.winningPercentage).toFixed(3)}</td>
                  <td>{r.wins}</td>
                  <td>{r.losses}</td>
                  <td>{r.ties}</td>
                  <td>{r.games}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}