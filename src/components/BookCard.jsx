import React from "react";

// Returns the cover image URL or a placeholder if not available
function getCoverImageUrl(coverId, size = "M") {
  return coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`
    : "https://via.placeholder.com/180x260?text=No+Cover";
}

export default function BookCard({ book }) {
  const bookTitle = book.title ?? "Untitled";
  const bookAuthors = (book.author_name || []).join(", ");
  const publishYear = book.first_publish_year ?? "—";
  const coverImg = getCoverImageUrl(book.cover_i, "M");
  const openLibraryLink = book.key ? `https://openlibrary.org${book.key}` : "#";

  return (
    <article className="card">
      <div className="cover">
        <img src={coverImg} alt={`${bookTitle} cover`} loading="lazy" />
      </div>
      <div className="meta">
        <h3 title={bookTitle}>{bookTitle}</h3>
        <p className="authors">{bookAuthors || "Unknown author"}</p>
        <p className="pill">First published: {publishYear}</p>
        <a className="more" href={openLibraryLink} target="_blank" rel="noreferrer">
          View on Open Library →
        </a>
      </div>
    </article>
  );
}
