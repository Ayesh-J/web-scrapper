import { useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [query, setQuery] = useState("restaurants in goa");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `http://localhost:5000/api/leads/search?q=${encodeURIComponent(query)}`
      );

      setResults([response.data]);
    } catch (error) {
      console.error(error);
      alert("Scraper failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Goa Lead Engine</h1>

      <div
        style={{
          marginTop: "20px",
          marginBottom: "20px",
          display: "flex",
          gap: "10px",
        }}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search businesses..."
          style={{
            padding: "10px",
            width: "400px",
          }}
        />

        <button
          onClick={handleSearch}
          disabled={loading}
          style={{
            padding: "10px 20px",
            cursor: "pointer",
          }}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {results.length > 0 && results[0].businesses ? (
        <div style={{ marginTop: "30px" }}>
          <h2>Businesses Found</h2>

          <table border="1" cellPadding="10">
            <thead>
              <tr>
                <th>#</th>
                <th>Business Name</th>
              </tr>
            </thead>

            <tbody>
              {results[0].businesses.map((business, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{business}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        results.length > 0 && (
          <div style={{ marginTop: "30px" }}>
            <h2>Search Result</h2>

            <table border="1" cellPadding="10">
              <thead>
                <tr>
                  <th>Search Term</th>
                  <th>Title</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>{results[0].searchTerm}</td>
                  <td>{results[0].title}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
}