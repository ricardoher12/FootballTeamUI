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

  return (
    <div>
      <select value={column} onChange={e => setColumn(e.target.value)}>
        {columns.map(c => (
          <option key={c} value={c.replaceAll(" ", "")}>{c}</option>
        ))}
      </select>

      <input
        placeholder="Filter value"
        value={value}
        onChange={e => setValue(e.target.value)}
      />

      <button onClick={() => onFilter(column, value)}>
        Filter
      </button>
    </div>
  );
}
