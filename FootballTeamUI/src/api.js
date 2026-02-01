const API_BASE = "https://localhost:7207/api/FootballTeam"; // change if needed
const username = "admin";
const password = "secret";
const credentials = btoa(`${username}:${password}`);

export async function uploadCsv(file) {
  const formData = new FormData();
  formData.append("teamsFile", file);

  const response = await fetch(`${API_BASE}/csv-file`, {
    method: "POST",
    body: formData,
    headers: {
      "Authorization": `Basic ${credentials}`,
    }
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Upload failed");
  }

  return response.json();
}

export async function filterRecords(column, value) {
  const response = await fetch(`${API_BASE}?column=${column}&term=${value}`, {
    method: "GET",
    headers: { "Authorization": `Basic ${credentials}` }
  });

  
  if (!response.ok) {
    let error = await response.text();
    throw new Error("Filter failed " + error);
  }

  return response.json();
}
