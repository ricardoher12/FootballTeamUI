export default function RecordsTable({ records }) {
    if (!records?.length) return null;
  
    return (
      <>
        <h3>Records</h3>
        <table border="1">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Team</th>
              <th>Mascot</th>
              <th>Date Of Last Win</th>
              <th>Winning Percentage</th>
              <th>Wins</th>
              <th>Losses</th>
              <th>Ties</th>
              <th>Games</th>
            </tr>
          </thead>
          <tbody>
            {records.map(r => (
              <tr key={r.id}>
                <td>{r.rank}</td>
                <td>{r.team}</td>
                <td>{r.mascot}</td>
                <td>{r.dateOfLastWin}</td>
                <td>{r.winningPercentage}</td>
                <td>{r.wins}</td>
                <td>{r.losses}</td>
                <td>{r.ties}</td>
                <td>{r.games}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    );
  }
  