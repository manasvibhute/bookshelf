// src/components/FilterDropdown.jsx
import React from 'react';

const FilterDropdown = ({
  books,
  openFilterSection,
  setOpenFilterSection,
  selectedGenre,
  setSelectedGenre,
  selectedRating,
  setSelectedRating,
  darkMode,
}) => {
  return (
    <div
      className={`absolute top-12 right-0 w-28 shadow-lg rounded-2xl p-3 z-50 transition ${
        darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}
    >
      {/* Genre Section */}
      <div className="mb-2">
        <p
          className={`text-sm font-semibold mb-1 cursor-pointer ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}
          onClick={() =>
            setOpenFilterSection(openFilterSection === 'genre' ? '' : 'genre')
          }
        >
          Genre
        </p>
        {openFilterSection === 'genre' && (
          <div className="ml-2">
            {[
              'Fiction',
              'Non-Fiction',
              'Mystery',
              'Fantasy',
              'Science Fiction',
              'Biography',
              'Other',
            ].map((genre) => (
              <div key={genre} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="genre"
                  value={genre}
                  checked={selectedGenre === genre}
                  onChange={() => setSelectedGenre(genre)}
                />
                {/* ✅ White text in dark mode, black in light mode */}
                <label
                  className={`text-sm ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {genre}
                </label>
              </div>
            ))}
            <button
              className={`text-xs mt-1 underline ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}
              onClick={() => setSelectedGenre('')}
            >
              Clear Genre
            </button>
          </div>
        )}
      </div>

      {/* Rating Section */}
      {books.some((book) => book.status === 'Finished') && (
        <div>
          <p
            className={`text-sm font-semibold mb-1 cursor-pointer ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
            onClick={() =>
              setOpenFilterSection(openFilterSection === 'rating' ? '' : 'rating')
            }
          >
            Rating
          </p>
          {openFilterSection === 'rating' && (
            <div className="ml-2">
              {[1, 2, 3, 4, 5].map((r) => (
                <div key={r} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="rating"
                    value={r}
                    checked={selectedRating === r}
                    onChange={() => setSelectedRating(r)}
                  />
                  {/* ✅ White text for dark mode */}
                  <label
                    className={`text-sm ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {r} Star{r > 1 ? 's' : ''}
                  </label>
                </div>
              ))}
              <button
                className={`text-xs mt-1 underline ${
                  darkMode ? 'text-gray-300' : 'text-gray-500'
                }`}
                onClick={() => setSelectedRating(0)}
              >
                Clear Rating
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
