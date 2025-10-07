import React from "react";
import { FaThumbtack } from "react-icons/fa";

export default function QuoteCard({ quote, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-lg shadow-md flex flex-col justify-between cursor-pointer transition hover:shadow-xl ${quote.color}`}
    >
      <p className="text-lg mb-2 italic flex-1 text-gray-800">"{quote.text}"</p>
      <p className="text-sm text-gray-700 mb-2">— {quote.author}</p>
      <span className="inline-block text-sm font-semibold text-gray-700 bg-yellow-400 rounded-full px-2 py-1">
        {quote.mood}
      </span>
      {quote.isPinned && <FaThumbtack className="text-red-600 self-end mt-2" />}
    </div>
  );
}
