import React, { useState } from 'react';
import BookModal from './BookModal';
import AddBookForm from './AddBookForm';
import { FaStar } from 'react-icons/fa';
import '../../styles/CustomScrollbar.css';

export const initialBooks = [
  {
    id: 1,
    title: 'The Last Four Things',
    author: 'John Doe',
    genre: 'Non-Fiction',
    status: 'Want to Read',
    cover: 'https://th.bing.com/th/id/OIP.0qxWWiv5uAS-T2OK11jpawHaLZ?r=0&rs=1&pid=ImgDetMain&cb=idpwebp1&o=7&rm=3',
    rating: 0,
    remark: '',
  },
  {
    id: 2,
    title: 'The Prince & The Potter',
    author: 'Alice Green',
    genre: 'Fantasy',
    status: 'Reading',
    cover: 'https://static-cse.canva.com/blob/142533/Red-and-Beige-Cute-Illustration-Young-Adult-Book-Cover.jpg',
    rating: 0,
    remark: '',
  },
];


const Bookshelf = ({
  books = [],
  favorites,
  setFavorites,
  showFavorites,
  searchTerm,
  selectedGenre,
  selectedRating,
  handleAddBook,
  handleUpdateBook,
  darkMode // added
}) => {
  const [activeStatus, setActiveStatus] = useState('Want to Read');
  const [isAddBookOpen, setIsAddBookOpen] = useState(false);
  const [modalBook, setModalBook] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const statuses = ['Want to Read', 'Reading', 'Finished'];

  const filteredBooks = books.filter((book) => {
    if (showFavorites && !favorites.includes(book.id)) return false;
    if (book.status !== activeStatus) return false;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      if (!book.title.toLowerCase().includes(term) && !book.author.toLowerCase().includes(term))
        return false;
    }

    if (selectedGenre && book.genre !== selectedGenre) return false;
    if (activeStatus === 'Finished' && selectedRating > 0 && book.rating !== selectedRating)
      return false;

    return true;
  });

  return (
    <div
      className={`w-full h-[550px] mx-auto rounded-2xl p-4 flex flex-col border-4
      ${darkMode ? 'bg-gray-800 border-gradient-to-r from-purple-500 to-pink-500' : 'bg-purple-50 border-purple-600'}`}
    >
      {/* Header + Add Book */}
      <div className="flex justify-between items-center mb-2">
        <h2 className={`text-2xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Books</h2>
        <button
          onClick={() => setIsAddBookOpen(true)}
          className={`px-4 py-1 border-2 rounded-full font-semibold transition
            ${darkMode ? 'border-red-400 text-red-400 hover:bg-red-400 hover:text-white' : 'border-red-500 text-red-500 hover:bg-red-500 hover:text-white'}`}
        >
          ADD BOOK
        </button>
      </div>

      {/* Status Tabs */}
      <div className="flex justify-center gap-4 mb-6">
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => setActiveStatus(status)}
            className={`px-6 py-2 rounded-full font-semibold transition ${activeStatus === status
              ? 'bg-purple-500 text-white shadow-lg'
              : darkMode
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-white/70 text-gray-600 hover:bg-white'
              }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Books Grid */}
      <div className="custom-scrollbar grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 overflow-y-auto h-[380px] p-2">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className={`flex flex-col cursor-pointer relative rounded-2xl p-2 transition-transform
              ${darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-white text-gray-900'} shadow`}
            onClick={() => {
              setModalBook(book);
              setIsModalOpen(true);
            }}
          >
            <div className="w-full aspect-[2/3] rounded-2xl overflow-hidden shadow">
              <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
            </div>
            <div className="mt-2 text-left">
              <h3 className="text-sm font-semibold">{book.title}</h3>
              <p className="text-xs">{book.author || 'Unknown'}</p>
              <p className="text-xs px-2 py-0.5 rounded-full inline-block mt-1 bg-emerald-500 text-white">
                {book.genre}
              </p>
              {book.status === 'Finished' && (
                <div className="mt-1 flex flex-col">
                  <div className="flex gap-1 text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar key={star} size={16} color={star <= book.rating ? '#facc15' : '#d1d5db'} />
                    ))}
                  </div>
                  {book.remark && <p className="text-xs mt-1">{book.remark}</p>}
                </div>
              )}
            </div>
          </div>
        ))}

        {filteredBooks.length === 0 && <p className="text-gray-400 mt-4">No books found for "{activeStatus}".</p>}
      </div>

      {/* AddBook Modal */}
      <AddBookForm
        isOpen={isAddBookOpen}
        onClose={() => setIsAddBookOpen(false)}
        onSave={handleAddBook} // ✅ lift to Dashboard
        darkMode={darkMode}
      />

      {/* Book Modal */}
      <BookModal
        book={modalBook}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        toggleFavorite={toggleFavorite}
        isFavorite={modalBook && favorites.includes(modalBook.id)}
        onUpdate={handleUpdateBook} // ✅ use this instead of setBooksState
      />
    </div>
  );
};

export default Bookshelf;