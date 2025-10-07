// src/components/DailyQuoteCard.jsx
import React from "react";
import { FiRefreshCcw } from "react-icons/fi";
import { FaThumbtack } from "react-icons/fa";

export default function DailyQuoteCard({ dailyQuote, setDailyQuote, pinQuote, savedQuotes }) {
  if (!dailyQuote) return null;

  return (
    <div className={`p-6 rounded-lg shadow-lg flex flex-col justify-between h-64 relative ${dailyQuote.color} flex-shrink-0`}>
      <div className="absolute top-3 right-3 flex gap-2">
        <button
          onClick={() => dailyQuote && pinQuote(dailyQuote)}
          className="text-red-600 border border-red-400 bg-white/80 rounded-full p-2 hover:bg-white"
          title="Pin Daily Quote"
        >
          <FaThumbtack />
        </button>
        <button
          onClick={() =>
            setDailyQuote(savedQuotes[Math.floor(Math.random() * savedQuotes.length)])
          }
          className="text-blue-500 hover:text-blue-700 border border-blue-500 bg-white/80 rounded-full p-2 hover:bg-white"
          title="New Daily Quote"
        >
          <FiRefreshCcw />
        </button>
      </div>
      <h2 className="text-xl font-bold mb-2 text-gray-800">Daily Quote</h2>
      <p className="text-md flex-1 italic flex items-center justify-center text-center text-gray-800">
        "{dailyQuote.text}"
      </p>
      <p className="text-sm text-right text-gray-700">— {dailyQuote.author}</p>
    </div>
  );
}
