import { useRef } from "react";

export default function UploadForm({ onUpload }) {
  const fileInputRef = useRef(null);

  return (
    <div>
      <input
        type="text"
        placeholder="Select CSV file"
        readOnly
        onClick={() => fileInputRef.current.click()}
      />

      <input
        type="file"
        accept=".csv"
        hidden
        ref={fileInputRef}
        onChange={(e) => onUpload(e.target.files[0])}
      />
    </div>
  );
}
