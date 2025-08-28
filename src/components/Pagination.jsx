import React from "react";

export default function Pagination({ page, totalPages, onPrev, onNext }) {
  return (
    <div className="pagination">
      <button onClick={onPrev} disabled={page <= 1}>
        ← Prev
      </button>
      <span>
        {page} / {totalPages}
      </span>
      <button onClick={onNext} disabled={page >= totalPages}>
        Next →
      </button>
    </div>
  );
}
