import React, { useState, useCallback, useMemo, useEffect } from "react";
import Navbar from "../components/Navbar";
import AddQuoteModal from "../components/Quotes/AddQuoteModal";
import SavedQuotesList from "../components/Quotes/SavedQuotesList";
import DailyQuoteCard from "../components/Quotes/DailyQuoteCard";
import PinnedQuoteCard from "../components/Quotes/PinnedQuoteCard";
import QuoteModal from "../components/Quotes/QuoteModal";
import "../styles/CustomScrollbar.css";
import { useNavigate } from "react-router-dom";

const moods = ["Random", "Happy", "Motivated", "Calm"];

export default function Quotes({ darkMode, toggleDarkMode }) {
    const navigate = useNavigate();
    const [savedQuotes, setSavedQuotes] = useState([]);
    const [activeMood, setActiveMood] = useState("Random");
    const [selectedQuote, setSelectedQuote] = useState(null);
    const [modalColor, setModalColor] = useState("");
    const [dailyQuote, setDailyQuote] = useState(null);
    const logoutUser = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/auth/login");
    };

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user")); // ✅ consistent key
        const token = localStorage.getItem("token");

        if (!user?.id || !token) {
            navigate("/auth/login");
            return;
        }

        const fetchQuotes = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/quotes", {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                });

                const data = await res.json();

                if (!res.ok) {
                    if (res.status === 401) {
                        // ⛔ currently: localStorage.clear();
                        logoutUser();
                    }
                    console.error("Failed to fetch quotes:", data);
                    return;
                }

                if (!Array.isArray(data)) {
                    console.error("Quotes API did not return an array:", data);
                    return;
                }

                const enrichedQuotes = data.map(q => ({
                    ...q,
                    author: q.author || "Unknown",
                    color: "bg-yellow-200",
                    isPinned: false
                }));

                setSavedQuotes(enrichedQuotes);
                setDailyQuote(enrichedQuotes[Math.floor(Math.random() * enrichedQuotes.length)]);
            } catch (err) {
                console.error("FETCH QUOTES ERROR:", err);
                logoutUser();
            }
        };

        fetchQuotes();
    }, [navigate]);

    const addQuote = useCallback(
        async (newQuote) => {
            try {
                const user = JSON.parse(localStorage.getItem("user")); // ✅ consistent key
                const token = localStorage.getItem("token");

                if (!user?.id || !token) {
                    navigate("/auth/login");
                    return;
                }

                const res = await fetch(`http://localhost:5000/api/quotes/user/${user.id}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}` // ✅ send token
                    },
                    body: JSON.stringify({
                        text: newQuote.text,
                        mood: newQuote.mood
                    })
                });

                const savedQuote = await res.json();

                if (!res.ok) {
                    if (res.status === 401) {
                        // ⛔ currently: localStorage.clear();
                        logoutUser();
                    }
                    console.error("Failed to save quote:", savedQuote);
                    return;
                }

                if (savedQuote?.id) {
                    const uiQuote = {
                        ...savedQuote,
                        author: newQuote.author,
                        color: newQuote.color,
                        isPinned: false
                    };

                    setSavedQuotes((prev) => [uiQuote, ...prev]);
                    if (!dailyQuote) setDailyQuote(uiQuote);
                }
            } catch (error) {
                console.error("QUOTE SAVE ERROR:", error);
                // CHANGE THIS
                logoutUser();
            }
        },
        [dailyQuote, navigate]
    );

    const pinQuote = (quoteToPin) => {
        setSavedQuotes((prev) =>
            prev.map((q) => ({ ...q, isPinned: q.id === quoteToPin.id }))
        );
        setSelectedQuote(null);
    };

    const deleteQuote = (id) => {
        setSavedQuotes((prev) => prev.filter((q) => q.id !== id));
        setSelectedQuote(null);
    };

    const setQuoteColor = (colorClass) => {
        setSavedQuotes((prev) =>
            prev.map((q) =>
                q.id === selectedQuote.id ? { ...q, color: colorClass } : q
            )
        );
        setModalColor(colorClass);
    };

    const handleQuoteClick = (quote) => {
        setSelectedQuote(quote);
        setModalColor(quote.color);
    };

    const pinnedQuote = useMemo(
        () => savedQuotes.find((q) => q.isPinned) || null,
        [savedQuotes]
    );

    const filteredQuotes = useMemo(() => {
        const unpinnedQuotes = savedQuotes.filter(
            (q) => !q.isPinned || q.id === dailyQuote?.id
        );
        if (activeMood === "Random")
            return unpinnedQuotes.filter((q) => q.id !== pinnedQuote?.id);
        return unpinnedQuotes.filter(
            (q) => q.mood === activeMood && q.id !== pinnedQuote?.id
        );
    }, [savedQuotes, activeMood, dailyQuote, pinnedQuote]);

    return (
        <div
            className={`h-screen flex flex-col overflow-hidden ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
                }`}
        >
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 w-full">
                    {dailyQuote && (
                        <DailyQuoteCard
                            dailyQuote={dailyQuote}
                            setDailyQuote={setDailyQuote}
                            pinQuote={pinQuote}
                            savedQuotes={savedQuotes}
                        />
                    )}
                    <PinnedQuoteCard pinnedQuote={pinnedQuote} />
                </div>

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">My Saved Quotes ({activeMood})</h2>
                    <AddQuoteModal addQuote={addQuote} darkMode={darkMode} />
                </div>

                <div
                    className={`custom-scrollbar flex-1 overflow-y-auto p-4 rounded-xl
          ${darkMode
                            ? "bg-gray-800 text-gray-100 border border-gray-500"
                            : "bg-gray-100 text-gray-900"
                        }`}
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