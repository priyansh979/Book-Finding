import React, { useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Function to search books from Open Library
  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setBooks([]);
    try {
      const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(query.trim())}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Something went wrong");
      const data = await res.json();
      setBooks(data.docs || []);
      if ((data.docs || []).length === 0) setError("No results found.");
    } catch (err) {
      setError("Unable to fetch books. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>Book Finder</h1>
      <form onSubmit={searchBooks} className="search">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a book title..."
        />
        <button type="submit" disabled={!query.trim() || loading}>
          Search
        </button>
      </form>
      {loading && <div className="loader"><div className="spinner" /> Loading...</div>}
      {error && !loading && <div className="error">{error}</div>}
      <div className="grid">
        {books.map((book) => (
          <BookCard key={book.key + (book.cover_i || "")}
            title={book.title}
            author={book.author_name ? book.author_name.join(", ") : "Unknown"}
            year={book.first_publish_year || "-"}
            coverId={book.cover_i}
            link={book.key ? `https://openlibrary.org${book.key}` : "#"}
          />
        ))}
      </div>
    </div>
  );
}

// Simple BookCard component for showing book info
function BookCard({ title, author, year, coverId, link }) {
  const img = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/180x260?text=No+Cover";
  return (
    <article className="card">
      <div className="cover">
        <img src={img} alt={`${title} cover`} loading="lazy" />
      </div>
      <div className="meta">
        <h3>{title}</h3>
        <p className="authors">{author}</p>
        <p className="pill">First published: {year}</p>
        <a className="more" href={link} target="_blank" rel="noreferrer">
          View on Open Library →
        </a>
      </div>
    </article>
  );
}
