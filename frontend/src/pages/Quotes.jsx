import React, { useState, useCallback, useMemo, useEffect } from "react";
import Navbar from "../components/Navbar";
import AddQuoteModal from "../components/Quotes/AddQuoteModal";
import SavedQuotesList from "../components/Quotes/SavedQuotesList";
import DailyQuoteCard from "../components/Quotes/DailyQuoteCard";
import PinnedQuoteCard from "../components/Quotes/PinnedQuoteCard";
import QuoteModal from "../components/Quotes/QuoteModal";
import "../styles/CustomScrollbar.css";

const initialQuotes = [
    { id: 1, text: "Be yourself; everyone else is taken.", author: "Oscar Wilde", mood: "Happy", color: "bg-yellow-200", isPinned: false },
    { id: 2, text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein", mood: "Motivated", color: "bg-green-200", isPinned: false },
];

const moods = ["Random", "Happy", "Motivated", "Calm"];

export default function Quotes({ darkMode, toggleDarkMode }) {
    const [savedQuotes, setSavedQuotes] = useState(initialQuotes);
    const [activeMood, setActiveMood] = useState("Random");
    const [selectedQuote, setSelectedQuote] = useState(null);
    const [modalColor, setModalColor] = useState("");
    const [dailyQuote, setDailyQuote] = useState(
        savedQuotes[Math.floor(Math.random() * savedQuotes.length)]
    );
    const [protectedQuotes, setProtectedQuotes] = useState([]); // ✅ fixed

    // Fetch protected quotes from Postgres backend if needed
    useEffect(() => {
        // Example: fetch from /api/quotes/protected
        // fetch('/api/quotes/protected')
        //   .then(res => res.json())
        //   .then(data => setProtectedQuotes(data))
        //   .catch(err => console.log(err));
    }, []);

    const addQuote = useCallback(
        (newQuote) =>
            setSavedQuotes((prev) => [{ ...newQuote, id: Date.now(), isPinned: false }, ...prev]),
        []
    );

    const pinQuote = (quoteToPin) => {
        setSavedQuotes((prev) => prev.map((q) => ({ ...q, isPinned: q.id === quoteToPin.id })));
        setSelectedQuote(null);
    };

    const deleteQuote = (id) => {
        setSavedQuotes((prev) => prev.filter((q) => q.id !== id));
        setSelectedQuote(null);
    };

    const setQuoteColor = (colorClass) => {
        setSavedQuotes((prev) =>
            prev.map((q) => (q.id === selectedQuote.id ? { ...q, color: colorClass } : q))
        );
        setModalColor(colorClass);
    }

    const handleQuoteClick = (quote) => {
        setSelectedQuote(quote);
        setModalColor(quote.color);
    };

    const pinnedQuote = useMemo(() => savedQuotes.find((q) => q.isPinned) || null, [savedQuotes]);

    const filteredQuotes = useMemo(() => {
        const unpinnedQuotes = savedQuotes.filter((q) => !q.isPinned || q.id === dailyQuote?.id);
        if (activeMood === "Random") return unpinnedQuotes.filter((q) => q.id !== pinnedQuote?.id);
        return unpinnedQuotes.filter((q) => q.mood === activeMood && q.id !== pinnedQuote?.id);
    }, [savedQuotes, activeMood, dailyQuote, pinnedQuote]);

    return (
        <div className={`h-screen flex flex-col overflow-hidden ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'}`}>
            <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

            <div className="p-6 flex flex-col flex-1 w-full max-w-7xl mx-auto space-y-6 min-h-0">
                {/* Mood Board */}
                <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-2">Mood Board</h3>
                    <div className="flex gap-3 overflow-x-auto">
                        {moods.map((mood) => (
                            <button
                                key={mood}
                                onClick={() => setActiveMood(mood)}
                                className={`px-4 py-2 rounded-full border transition whitespace-nowrap ${activeMood === mood
                                    ? "bg-purple-500 text-white border-purple-500"
                                    : "bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200"
                                    }`}
                            >
                                {mood}
                            </button>
                        ))}
                    </div>
                </div>

                {protectedQuotes.length > 0 && (
                    <div className="text-green-500 mb-4">
                        Protected quotes from backend: {protectedQuotes.map(q => q.text).join(", ")}
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 w-full">
                    <DailyQuoteCard
                        dailyQuote={dailyQuote}
                        setDailyQuote={setDailyQuote}
                        pinQuote={pinQuote}
                        savedQuotes={savedQuotes}
                    />
                    <PinnedQuoteCard pinnedQuote={pinnedQuote} />
                </div>

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">My Saved Quotes ({activeMood})</h2>
                    <AddQuoteModal addQuote={addQuote} darkMode={darkMode} />
                </div>

                <div className={`custom-scrollbar flex-1 overflow-y-auto p-4 rounded-xl
                    ${darkMode ? 'bg-gray-800 text-gray-100 border border-gray-500' : 'bg-gray-100 text-gray-900'}`}
                >
                    {filteredQuotes.length > 0 ? (
                        <SavedQuotesList quotes={filteredQuotes} onQuoteClick={handleQuoteClick} />
                    ) : (
                        <div className="flex items-center justify-center h-full text-lg italic text-gray-400">
                            No quotes for "{activeMood}" mood yet.
                        </div>
                    )}
                </div>

                <QuoteModal
                    selectedQuote={selectedQuote}
                    setSelectedQuote={setSelectedQuote}
                    savedQuotes={savedQuotes}
                    setSavedQuotes={setSavedQuotes}
                    deleteQuote={deleteQuote}
                    pinQuote={pinQuote}
                    setQuoteColor={setQuoteColor}
                    modalColor={modalColor}
                />
            </div>
        </div>
    );
}
