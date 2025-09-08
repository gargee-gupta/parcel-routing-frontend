import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

function PremiumPage({premium, rules=[], onRulesUpdate}) {
  const [editing, setEditing] = useState(false);

  const defaultRules = [
    { name: "Insurance", rule: "value > 1000" },
    { name: "Mail", rule: "weight <= 1" },
    { name: "Regular", rule: "1 < weight <= 10" },
    { name: "Heavy", rule: "weight > 10" },
  ];

  useEffect(() => {
    axios.get(`${API_BASE}/rules`).then((res) => {
        onRulesUpdate(res.data.departments);  
    });
   }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedRules = Array.from(e.target.elements)
        .filter(el => el.name?.startsWith("rule-"))
        .map((el, i) => ({
        name: el.previousSibling.innerText,
        rule: el.value,
    }));


    try {
      await axios.post(`${API_BASE}/rules`, { departments: updatedRules }, {
        headers: { "Content-Type": "application/json" },
      });

      onRulesUpdate(updatedRules);
      alert("Rules updated successfully!");
      setEditing(false);
    } catch (err) {
      console.error(err);
      alert("ERROR! Failed to update rules.");
    }
  };
  const handleReset = async () => {
    try {
        await axios.post(`${API_BASE}/rules`, { departments: defaultRules }, {
        headers: { "Content-Type": "application/json" },
        });
        onRulesUpdate(defaultRules); 
        alert("Rules reset to default!");
        setEditing(false);
    } catch (err) {
        console.error(err);
        alert("Failed to reset rules");
    }
   };

  return (
     <div className="flex justify-center">
      <div
        className={`w-full max-w-md border-2 rounded-xl p-6 text-center transition ${
          premium
            ? "border-yellow-500 bg-black text-white hover:shadow-lg"
            : "border-blue-400 bg-white opacity-70"
        }`}
      >
        {!premium ? (
          <p className="text-gray-500">🔒 Go premium to unlock customizable features</p>
        ) : (
          <>
            {!editing ? (
              <div className="space-y-3">
                <button
                  onClick={() => setEditing(true)}
                  className="w-full px-4 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-600"
                >
                  Edit Business Rules
                </button>
                <button
                  onClick={handleReset}
                  className="px-3 py-1 text-sm bg-red-500 text-white rounded-md hover:bg-red-600"
                >
                  Reset
                </button>
              </div>
            ) : (
              <form className="space-y-3 text-left" onSubmit={handleSave}>
                {rules.map((r, i) => (
                  <div key={i}>
                    <label className="block text-sm font-medium text-yellow-400">
                      {r.name}
                    </label>
                    <input
                      type="text"
                      name={`rule-${i}`}
                      defaultValue={r.rule}
                      className={`w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 
                        ${premium
                            ? "bg-black text-yellow-400 border-yellow-600 focus:ring-yellow-500"
                            : "bg-white text-gray-800 border-gray-300 focus:ring-blue-500"
                        }`}
                    />
                  </div>
                ))}
                <div className="flex gap-2 mt-4">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-600"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="flex-1 px-4 py-2 bg-gray-300 text-black font-semibold rounded-lg hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default PremiumPage;
