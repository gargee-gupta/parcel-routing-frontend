import { useEffect, useState } from "react";
import FileUpload from "./components/FileUpload";
import ParcelTable from "./components/ParcelTable";
import PremiumPage from "./components/PremiumPage";
import axios from "axios";
import { Sparkles, Send } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

function App() {
  const [parcels, setParcels] = useState([]);
  const [premium, setPremium] = useState(false);
  const [file, setFile] = useState(null);
  const [rules, setRules] = useState([]);

  useEffect(() => {
    axios.get(`${API_BASE}/rules`).then(res => setRules(res.data.departments || []));
  }, []);

  const handleRulesUpdate = async (updatedRules) => {
    setRules(updatedRules);

    if (parcels.length) {
      try {
        const res = await axios.post(`${API_BASE}/re-evaluate`, parcels, {
          headers: { "Content-Type": "application/json" },
        });
        setParcels(res.data.parcels);
      } catch (err) {
        console.error("Re-evaluation failed", err);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <header 
          className={`w-full shadow-md px-6 py-4 flex justify-between items-center ${
            premium
              ? "bg-black text-yellow-400"
              : "bg-blue-900 text-white"
      }`}>
        <h1 className="text-xl font-bold">Parcel Distribution System</h1>
        <button
          className={`px-5 py-2 font-medium rounded-lg shadow-md flex items-center gap-2 transition ${
          premium
            ? "bg-yellow-500 text-black hover:bg-yellow-600"
            : "bg-white text-blue-700 border border-blue-300 hover:bg-blue-50"
        }`}
          onClick={() => setPremium(!premium)}
        >
          {premium && <Sparkles className="w-4 h-4 text-black" />}
          {premium ? "Premium Active" : "Go Premium"}
        </button>
      </header>

      <main className={`flex-1 p-6 overflow-y-auto space-y-8 ${
        premium ? "bg-gray-900" : "bg-gray-100"
      }`}>
        <FileUpload setParcels={setParcels} file={file} setFile={setFile} premium={premium} rules={rules}/>

        <PremiumPage file={file} setParcels={setParcels} premium={premium} rules={rules} onRulesUpdate={handleRulesUpdate}/>

        <ParcelTable parcels={parcels} premium={premium} />
      </main>

      <footer
          className={`text-center py-3 text-sm ${
            premium ? "bg-black text-yellow-400" : "bg-blue-900 text-white"
          }`}
      >
          © {new Date().getFullYear()} Parcel Distribution System
      </footer>
    </div>
  );
}

export default App;
