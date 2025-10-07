// src/components/QuoteModal.jsx
import React from "react";
import { FiTrash2, FiCheck } from "react-icons/fi";
import { FaThumbtack } from "react-icons/fa";

const moods = ["Happy", "Motivated", "Calm"];

export default function QuoteModal({
  selectedQuote,
  setSelectedQuote,
  savedQuotes,
  setSavedQuotes,
  deleteQuote,
  pinQuote,
  setQuoteColor,
  modalColor,
  darkMode, // 👈 added this prop
}) {
  if (!selectedQuote) return null;

  const colors = [
    "bg-red-200",
    "bg-green-200",
    "bg-blue-200",
    "bg-yellow-200",
    "bg-purple-200",
  ];

  // Update quote in savedQuotes
  const handleChange = (field, value) => {
    setSavedQuotes((prev) =>
      prev.map((q) =>
        q.id === selectedQuote.id ? { ...q, [field]: value } : q
      )
    );
    setSelectedQuote((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className={`fixed inset-0 flex items-center justify-center z-50 p-4 ${darkMode ? "bg-black bg-opacity-80" : "bg-black bg-opacity-50"}`}>
      <div
        className={`p-6 rounded-2xl shadow-lg w-full max-w-md relative transition ${darkMode
          ? "bg-gray-800 text-white border border-gray-600" // dark mode overrides color
          : `${modalColor || selectedQuote.color} text-gray-900 border border-gray-300`
          }`}
      >
        {/* Top Buttons */}
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={() => deleteQuote(selectedQuote.id)}
            className={`p-2 rounded-full border ${darkMode
              ? "border-gray-600 bg-gray-700 hover:bg-red-600"
              : "border-gray-300 bg-white/90 hover:bg-red-100"
              } transition`}
            title="Delete Quote"
          >
            <FiTrash2
              className={`w-4 h-4 ${darkMode ? "text-red-300" : "text-red-500"
                }`}
            />
          </button>
          <button
            onClick={() => pinQuote(selectedQuote)}
            className={`p-2 rounded-full border transition ${darkMode
              ? "border-gray-600 bg-gray-700 hover:bg-gray-600"
              : "border-gray-300 bg-white/90 hover:bg-white"
              } ${selectedQuote.isPinned ? "ring-2 ring-yellow-500" : ""}`}
            title="Pin Quote"
          >
            <FaThumbtack
              className={`w-4 h-4 ${darkMode ? "text-yellow-400" : "text-yellow-500"
                }`}
            />
          </button>
        </div>

        <h2
          className={`text-xl font-bold mb-4 mt-5 ${darkMode ? "text-white" : "text-gray-800"
            }`}
        >
          Edit Quote
        </h2>

        <div className="flex flex-col gap-3">
          <textarea
            value={selectedQuote.text}
            onChange={(e) => handleChange("text", e.target.value)}
            className={`w-full p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 ${darkMode
              ? "bg-gray-700 border-gray-600 text-white focus:ring-purple-400"
              : "bg-white border-gray-300 text-black focus:ring-purple-500"
              }`}
            rows={3}
          />
          <input
            type="text"
            value={selectedQuote.author}
            onChange={(e) => handleChange("author", e.target.value)}
            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${darkMode
              ? "bg-gray-700 border-gray-600 text-white focus:ring-purple-400"
              : "bg-white border-gray-300 text-black focus:ring-purple-500"
              }`}
          />

          {/* Mood Dropdown */}
          <select
            value={selectedQuote.mood}
            onChange={(e) => handleChange("mood", e.target.value)}
            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${darkMode
              ? "bg-gray-700 border-gray-600 text-white focus:ring-purple-400"
              : "bg-white border-gray-300 text-black focus:ring-purple-500"
              }`}
          >
            {moods.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* Color picker + Close */}
        <div className="flex justify-between items-center mt-4">
          <div className="flex gap-2">
            {colors.map((c) => (
              <div
                key={c}
                onClick={() => setQuoteColor(c)}
                className={`${c} w-6 h-6 rounded-full cursor-pointer border-2 ${modalColor === c
                  ? "border-black ring-2 ring-offset-2 ring-black"
                  : "border-gray-300"
                  }`}
              ></div>
            ))}
          </div>
          <button
            onClick={() => setSelectedQuote(null)}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 shadow-md"
          >
            <FiCheck />
          </button>
        </div>
      </div>
    </div>
  );
}
