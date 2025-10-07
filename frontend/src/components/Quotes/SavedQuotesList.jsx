import React from "react";
import { FaThumbtack } from "react-icons/fa";

const SavedQuotesList = ({ quotes, onQuoteClick }) => {
  return (
    <div className="flex-1 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pb-4 pr-2 min-h-0">
      {quotes.map((quote) => (
        <div
          key={quote.id}
          onClick={() => onQuoteClick(quote)}
          className={`p-3 rounded-lg shadow-md flex flex-col justify-between cursor-pointer transition hover:shadow-xl h-36 ${quote.color}`}
        >
          <div className="flex justify-between items-start mb-1">
            <span className="inline-block text-xs font-semibold text-gray-700 bg-yellow-400 rounded-full px-2 py-0.5">
              {quote.mood}
            </span>
            {quote.isPinned && <FaThumbtack className="text-red-600 w-4 h-4" />}
          </div>
          <p className="text-sm italic flex-1 text-gray-800 mb-1 line-clamp-2">
            "{quote.text}"
          </p>
          <p className="text-xs text-gray-700 text-right">— {quote.author}</p>
        </div>
      ))}
    </div>
  );
};

export default SavedQuotesList;
