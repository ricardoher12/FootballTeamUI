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

  async function handleUpload(file) {
    setSelectedFile(file);
  }

  async function handleSearch() {
    if (!selectedFile) return alert("Select a file first");

    try {
      setFilterSearch(false);
      const result = await uploadCsv(selectedFile);
      setRecords(result.records);
      setErrors(result.errors);
      setSummary({ inserted: result.inserted, failed: result.failed });
    } catch (err) {
      alert(err.message);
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
    <div>
      <h2>CSV Upload</h2>

      <UploadForm onUpload={handleUpload} />
      <button onClick={handleSearch}>Search</button>

      {summary && (
        <p>
          Inserted: {summary.inserted} | Failed: {summary.failed}
        </p>
      )}

      <ErrorsTable errors={errors} />

      <hr />

      {(records.length > 0 || filterSearch) && (
        <FilterBar onFilter={handleFilter} />
      )}

      {records.length > 0 && (
        
          <RecordsTable records={records} />
      )}
    </div>
  );
}
