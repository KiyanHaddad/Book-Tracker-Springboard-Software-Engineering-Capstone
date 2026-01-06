import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const [showBanner, setShowBanner] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  // --------------------
  // API
  // --------------------
  const search = async () => {
    const q = query.trim();
    if (!q) return;

    const res = await fetch(`/api/books/search?q=${encodeURIComponent(q)}`);
    if (!res.ok) return;

    const data = await res.json();
    setResults(Array.isArray(data) ? data : []);
  };

  const loadFavorites = async () => {
    const res = await fetch("/api/books/favorites");
    if (!res.ok) return;

    const data = await res.json();
    setFavorites(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const isSaved = (openLibraryId) =>
    favorites.some((b) => b.openLibraryId === openLibraryId);

  const save = async (book) => {
    await fetch("/api/books/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    await loadFavorites();
    setShowBanner(true);
  };

  const remove = async (id) => {
    await fetch(`/api/books/${id}`, { method: "DELETE" });
    await loadFavorites();
  };

  // --------------------
  // UI
  // --------------------
  return (
    <div className="app">
      {/* NAV */}
      <nav className="nav">
        <h1>📚 Book Tracker</h1>
        <button onClick={() => setShowAuth(true)}>
          Login / Signup (Demo)
        </button>
      </nav>

      {/* INFO BANNER */}
      {showBanner && (
        <div className="banner">
          <strong>Heads up:</strong> In a full production version, saving
          favorites would require an account. Login / signup is shown here only
          to demonstrate planned functionality.
        </div>
      )}

      {/* SEARCH */}
      <section className="search">
        <input
          placeholder="Search books by title, author, keyword..."
          value={query}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            if (val.trim() === "") setResults([]);
          }}
          onKeyDown={(e) => e.key === "Enter" && search()}
        />

        <button onClick={search}>Search</button>

        <button
          className="ghost"
          onClick={() => {
            setQuery("");
            setResults([]);
          }}
        >
          Clear
        </button>
      </section>

      {/* RESULTS */}
      <section>
        <h2>Results</h2>
        <div className="grid">
          {results.map((b) => {
            const saved = isSaved(b.openLibraryId);
            return (
              <div className="card" key={b.openLibraryId}>
                <h3>{b.title}</h3>
                <p>{b.author}</p>

                <button
                  disabled={saved}
                  className={saved ? "saved" : ""}
                  onClick={() => save(b)}
                >
                  {saved ? "Saved ✓" : "Save"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAVORITES */}
      <section>
        <h2>⭐ Favorites</h2>
        <div className="grid">
          {favorites.map((b) => (
            <div className="card saved-card" key={b._id}>
              <h3>{b.title}</h3>
              <p>{b.author}</p>
              <button className="danger" onClick={() => remove(b._id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* AUTH MODAL (DEMO ONLY) */}
      {showAuth && (
        <div className="modal-backdrop">
          <div className="modal">
            <h2>Login / Signup (Demo)</h2>

            <p className="muted">
              This authentication flow is included to demonstrate future
              capability only. Accounts are not required to use the app
              in its current form.
            </p>

            <input placeholder="Email (demo)" disabled />
            <input placeholder="Password (demo)" disabled />

            <button disabled>Create Account</button>

            <button className="ghost" onClick={() => setShowAuth(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
