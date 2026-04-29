import { useEffect, useState } from "react";
import { getProfiles, exportCSV } from "../services/api";

export default function Dashboard({ token }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await getProfiles(token);
      setData(res.data.data);
    } catch {
      alert("Failed to fetch");
    }
  };

  const handleExport = async () => {
    try {
      const res = await exportCSV(token);
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = "profiles.csv";
      a.click();
    } catch {
      alert("Export failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Profiles</h2>
      <button onClick={handleExport}>Export CSV</button>

      <ul>
        {data.map((p, i) => (
          <li key={i}>
            {p.gender} | {p.age} | {p.country_id}
          </li>
        ))}
      </ul>
    </div>
  );
}