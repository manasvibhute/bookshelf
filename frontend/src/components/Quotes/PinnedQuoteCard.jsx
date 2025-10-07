// src/components/PinnedQuoteCard.jsx
import React from "react";

export default function PinnedQuoteCard({ pinnedQuote }) {
  return (
    <div className={`p-6 rounded-lg shadow-lg flex flex-col justify-between h-64 relative ${pinnedQuote ? pinnedQuote.color : "bg-yellow-200 border-2 border-yellow-500"}`}>
      <h2 className="text-xl font-bold mb-2 text-gray-800">Pinned Favorite</h2>
      {pinnedQuote ? (
        <>
          <p className="text-md flex-1 italic flex items-center justify-center text-center text-gray-800">
            "{pinnedQuote.text}"
          </p>
          <p className="text-sm text-right text-gray-700">— {pinnedQuote.author}</p>
        </>
      ) : (
        <p className="text-md flex-1 flex items-center justify-center text-center text-yellow-800">
          No pinned quote yet. Pin a quote to see it here!
        </p>
      )}
    </div>
  );
}
