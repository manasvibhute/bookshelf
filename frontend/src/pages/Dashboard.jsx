import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Bookshelf from "../components/Books/Bookshelf";
import FilterDropdown from '../components/Books/FilterDropdown';
import { FaFilter, FaHeart, FaRegHeart } from 'react-icons/fa';

const Dashboard = ({ darkMode, toggleDarkMode, currentUser, handleLogout }) => {
  console.log("currentUser prop:", currentUser);

  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [openFilterSection, setOpenFilterSection] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedRating, setSelectedRating] = useState(0);

  const userId = currentUser?.id;

  // Fetch user books from backend
  useEffect(() => {
    if (!userId) return;

    const fetchUserBooks = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/books/user/${userId}`);
        const data = await res.json();
        console.log('Fetched books:', data); // <--- debug log
        // if (data.success) setBooks(data.books); // ❌ current code
        setBooks(data); // ✅ just set the array returned from backend
      } catch (err) {
        console.error(err);
      }
    };

    fetchUserBooks();
  }, [userId]);

  const handleUpdateBook = (updatedBook) => {
    setBooks((prevBooks) =>
      prevBooks.map((b) => (b.id === updatedBook.id ? updatedBook : b))
    );
  };

  const handleAddBook = async (newBook) => {
    if (!currentUser?.id) return;

    try {
      const res = await fetch(`http://localhost:5000/api/books/user/${currentUser.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBook),
      });
      const data = await res.json();
      if (data.id) setBooks(prev => [...prev, data]); // update Dashboard state
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'} min-h-screen`}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <div className="p-4 space-y-3">
        <div className={`text-xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Hi {currentUser?.name || 'Reader'} 👋
        </div>

        {/* Search + Filter + Favorites */}
        <div className="flex items-center justify-center gap-4 mt-4">
          <input
            type="text"
            placeholder="Search books..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full px-3 py-1.5 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 ${darkMode ? 'bg-gray-800 border border-gray-600 text-white' : 'bg-white border border-gray-300 text-gray-900'
              }`}
          />

          {/* Filter Button */}
          <div className="relative">
            <button
              className={`p-3 rounded-full transition ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-purple-100 hover:bg-purple-200'}`}
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <FaFilter className={`${darkMode ? 'text-white' : 'text-gray-700'}`} />
            </button>

            {isFilterOpen && (
              <FilterDropdown
                books={books}
                openFilterSection={openFilterSection}
                setOpenFilterSection={setOpenFilterSection}
                selectedGenre={selectedGenre}
                setSelectedGenre={setSelectedGenre}
                selectedRating={selectedRating}
                setSelectedRating={setSelectedRating}
                darkMode={darkMode}
              />
            )}
          </div>

          {/* Favorites Button */}
          <button
            className={`p-3 rounded-full transition ${showFavorites
              ? darkMode ? 'bg-red-700' : 'bg-red-200'
              : darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-red-100 hover:bg-red-200'
              }`}
            onClick={() => setShowFavorites(!showFavorites)}
          >
            {showFavorites ? <FaHeart className="text-red-500" /> : <FaRegHeart className="text-red-500" />}
          </button>
        </div>

        {/* Bookshelf */}
        <Bookshelf
          books={books}
          favorites={favorites}
          setFavorites={setFavorites}
          showFavorites={showFavorites}
          searchTerm={searchTerm}
          selectedGenre={selectedGenre}
          selectedRating={selectedRating}
          handleAddBook={handleAddBook}
          handleUpdateBook={handleUpdateBook}
          darkMode={darkMode}
        />
      </div>
    </div>
  );
};

export default Dashboard;
