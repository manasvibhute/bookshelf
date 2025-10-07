import React, { useState } from "react";
import { FiCheck, FiX } from "react-icons/fi";

const moodOptions = ["Happy", "Motivational", "Calm", "Random"];
const colorOptions = [
  { name: "red", class: "bg-gradient-to-r from-red-400 to-red-200" },
  { name: "green", class: "bg-gradient-to-r from-green-400 to-green-200" },
  { name: "blue", class: "bg-gradient-to-r from-blue-400 to-blue-200" },
  { name: "yellow", class: "bg-gradient-to-r from-yellow-400 to-yellow-200" },
  { name: "purple", class: "bg-gradient-to-r from-purple-400 to-purple-200" },
];

const AddQuote = ({ addQuote, darkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [mood, setMood] = useState("Random");
  const [color, setColor] = useState("yellow"); // default yellow

  const handleSave = () => {
    if (!text.trim()) return;
    const selectedColorClass = colorOptions.find(c => c.name === color).class;

    addQuote({
      text,
      author: author || "Unknown",
      mood,
      color: selectedColorClass,
    });

    // Reset form
    setText("");
    setAuthor("");
    setMood("Random");
    setColor(colorOptions[3].name);
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-purple-500 text-white rounded-lg shadow hover:bg-purple-600 transition"
      >
        + Add a Quote
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            className={`p-6 rounded-2xl shadow-lg w-full max-w-md relative transition-all ${
              darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-800"
            }`}
          >
            <h2
              className={`text-xl font-bold mb-4 ${
                darkMode ? "text-white" : "text-gray-800"
              }`}
            >
              Add New Quote
            </h2>

            <div className="flex flex-col gap-3">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Quote (required)"
                className={`w-full p-2 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  darkMode
                    ? "bg-gray-700 text-white placeholder-gray-300 border-gray-600"
                    : "bg-white text-gray-800 border-gray-300 placeholder-gray-500"
                }`}
                rows={3}
              />
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Author (optional)"
                className={`w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  darkMode
                    ? "bg-gray-700 text-white placeholder-gray-300 border-gray-600"
                    : "bg-white text-gray-800 border-gray-300 placeholder-gray-500"
                }`}
              />

              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className={`w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  darkMode
                    ? "bg-gray-700 text-white border-gray-600"
                    : "bg-white text-gray-800 border-gray-300"
                }`}
              >
                {moodOptions.map((m) => (
                  <option
                    key={m}
                    value={m}
                    className={darkMode ? "text-black" : "text-gray-800"} // ✅ options stay readable
                  >
                    {m}
                  </option>
                ))}
              </select>

              {/* Color Picker */}
              <div className="flex gap-2 flex-wrap mt-2">
                {colorOptions.map((c) => (
                  <div
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    className={`${c.class} w-8 h-8 rounded-full cursor-pointer border-2 ${
                      color === c.name
                        ? darkMode
                          ? "border-white"
                          : "border-black"
                        : darkMode
                        ? "border-gray-500"
                        : "border-gray-300"
                    }`}
                  ></div>
                ))}
              </div>

              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  <FiX /> Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex items-center gap-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                >
                  <FiCheck /> Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddQuote;
