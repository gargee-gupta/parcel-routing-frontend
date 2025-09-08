import axios from "axios";
import { useRef } from "react";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

function FileUpload({ setParcels, file, setFile, premium }) {
    const fileInputRef = useRef(null);
  const handleFileChange = async (e) => {
    const uploadedFile = e.target.files[0];
    setFile(uploadedFile);
    if (!uploadedFile) return;

    let formData = new FormData();
    formData.append("file", uploadedFile);

    try {
      const res = await axios.post(`${API_BASE}/parse-xml`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setParcels(res.data.parcels);
    } catch (err) {
      console.error("Upload failed", err);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setParcels([]);
    fileInputRef.current.value = "";
  }

  return (
    <div className="flex justify-center">
      <div
        className={`w-full max-w-lg border-2 border-dashed rounded-xl p-8 text-center transition relative cursor-pointer
          ${
            premium
              ? "border-yellow-500 bg-black text-yellow-400 hover:bg-gray-900"
              : "border-blue-400 bg-white text-blue-900 hover:bg-blue-50"
          }`}
        onClick={() => !file && fileInputRef.current?.click()}
      >
        {!file ? (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`mx-auto mb-3 w-12 h-12 ${
                premium ? "text-yellow-500" : "text-blue-500"
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M16 12l-4-4-4 4m4-4v12"
              />
            </svg>
            <p className="text-lg font-medium">
              Drop your{" "}
              <span
                className={`font-bold ${
                  premium ? "text-yellow-500" : "text-blue-600"
                }`}
              >
                .XML
              </span>{" "}
              file here
            </p>
            <p
              className={`text-sm ${
                premium ? "text-yellow-400/70" : "text-blue-500"
              }`}
            >
              or browse from your files
            </p>
          </>
        ) : (
          <>
            <p className="text-lg font-medium">
              📄 {file.name}
            </p>
            <button
              onClick={handleRemoveFile}
              className={`absolute top-2 right-2 ${
                premium
                  ? "text-yellow-500 hover:text-yellow-600"
                  : "text-red-500 hover:text-red-700"
              }`}
            >
              ✖
            </button>
          </>
        )}

        <input
          type="file"
          accept=".xml"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </div>
  );
}

export default FileUpload;
