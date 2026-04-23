import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import "../App.css";
import "../style.css";

export default function EntriesListPage() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEntries() {
      try {
        const res = await fetch("http://localhost:3000/api/form-entries");
        const data = await res.json();
        setEntries(data);
      } catch (err) {
        console.error("Failed to fetch entries:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchEntries();
  }, []);

  return (
    <>
     

      <section className="form-section">
        <div className="container">
          <h2>Saved Form Entries</h2>

          {loading && <p>Loading entries…</p>}

          {!loading && entries.length === 0 && (
            <p>No entries found. Submit the form to add one.</p>
          )}

          <div className="entries-grid">
            {entries.map((entry) => (
              <div key={entry.id} className="entry-card">
                <h3>{entry.name}</h3>
                <p><strong>Email:</strong> {entry.email}</p>
                <p><strong>Date:</strong> {entry.date}</p>
                <small>
                  Saved on:{" "}
                  {new Date(entry.created_at).toLocaleString("en-FI")}
                </small>
              </div>
            ))}
          </div>
        </div>
      </section>

      
    </>
  );
}
