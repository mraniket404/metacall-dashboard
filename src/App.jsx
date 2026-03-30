import { useEffect, useState } from "react";

function App() {
  const [functions, setFunctions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch functions
  const fetchFunctions = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:9000/api/inspect");
      const data = await res.json();
      setFunctions(data);
    } catch (err) {
      setMessage("Error fetching data ❌");
    }
    setLoading(false);
  };

  // Deploy example
  const deployExample = async () => {
    try {
      const res = await fetch("http://localhost:9000/api/deploy/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: "metacall-examples" }),
      });

      if (!res.ok) {
        setMessage("Deploy failed ❌ (expected)");
      } else {
        setMessage("Deploy success ✅");
      }

      fetchFunctions();
    } catch (err) {
      setMessage("Backend connection error ❌");
    }
  };

  useEffect(() => {
    fetchFunctions();
  }, []);

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6">
        MetaCall Dashboard 🚀
      </h1>

      <div className="flex gap-4 mb-6">
        <button
          onClick={fetchFunctions}
          className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
        >
          Refresh
        </button>

        <button
          onClick={deployExample}
          className="bg-green-500 px-4 py-2 rounded hover:bg-green-600"
        >
          Deploy Example
        </button>
      </div>

      {message && (
        <p className="mb-4 text-yellow-400">{message}</p>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : functions.length === 0 ? (
        <p>No functions deployed ❌</p>
      ) : (
        <ul className="bg-gray-800 p-4 rounded">
          {functions.map((f, i) => (
            <li key={i} className="border-b p-2">
              {f.name || "Unnamed Function"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;