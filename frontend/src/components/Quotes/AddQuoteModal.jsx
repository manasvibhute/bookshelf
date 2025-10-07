// src/components/AddQuoteModal.jsx
import React, { useState } from "react";

const colorOptions = [
  { name: "red", class: "bg-red-200" },
  { name: "green", class: "bg-green-200" },
  { name: "blue", class: "bg-blue-200" },
  { name: "yellow", class: "bg-yellow-200" },
  { name: "purple", class: "bg-purple-200" },
];

export default function AddQuoteModal({ addQuote, darkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [mood, setMood] = useState("Random");
  const [colorName, setColorName] = useState("yellow");

  const handleSave = () => {
    if (!text.trim()) return;
    const selectedColorClass = colorOptions.find(
      (c) => c.name === colorName
    ).class;
    addQuote({
      text,
      author: author || "Unknown",
      mood,
      color: selectedColorClass,
    });

    // Reset
    setText("");
    setAuthor("");
    setMood("Random");
    setColorName("yellow");
    setIsOpen(false);
  };

  return (
    <>
      {/* Button to open modal */}
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-purple-500 text-white rounded-lg shadow hover:bg-purple-600 transition"
      >
        + Add a Quote
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`p-6 rounded-xl shadow-lg w-full max-w-md ${
              darkMode
                ? "bg-gray-800 text-white border border-gray-600"
                : "bg-white text-black"
            }`}
          >
            <h2 className="text-xl font-bold mb-4">Add a Quote</h2>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter quote"
              className={`w-full border rounded p-2 mb-3 resize-none focus:ring-2 ${
                darkMode
                  ? "bg-gray-700 border-gray-600 text-white focus:ring-purple-400"
                  : "bg-white border-gray-300 text-black focus:ring-purple-500"
              }`}
              rows={3}
            />

            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Author (optional)"
              className={`w-full border rounded p-2 mb-3 focus:ring-2 ${
                darkMode
                  ? "bg-gray-700 border-gray-600 text-white focus:ring-purple-400"
                  : "bg-white border-gray-300 text-black focus:ring-purple-500"
              }`}
            />

            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className={`w-full border rounded p-2 mb-3 focus:ring-2 ${
                darkMode
                  ? "bg-gray-700 border-gray-600 text-white focus:ring-purple-400"
                  : "bg-white border-gray-300 text-black focus:ring-purple-500"
              }`}
            >
              <option>Happy</option>
              <option>Motivational</option>
              <option>Calm</option>
              <option>Random</option>
            </select>

            {/* Color Picker */}
            <div className="flex gap-2 mb-3">
              {colorOptions.map((c) => (
                <div
                  key={c.name}
                  onClick={() => setColorName(c.name)}
                  className={`${c.class} w-6 h-6 rounded-full cursor-pointer border-2 ${
                    colorName === c.name
                      ? "border-black ring-2 ring-offset-2 ring-black"
                      : "border-gray-300"
                  }`}
                  title={c.name}
                />
              ))}
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsOpen(false)}
                className={`px-4 py-2 rounded ${
                  darkMode
                    ? "bg-gray-600 text-white hover:bg-gray-500"
                    : "bg-gray-300 text-black hover:bg-gray-400"
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
