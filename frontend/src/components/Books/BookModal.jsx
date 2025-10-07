import React, { useState, useEffect } from 'react';
import { FaHeart, FaRegHeart, FaStar } from 'react-icons/fa';
import { FiEdit2 } from 'react-icons/fi';
import { AiOutlineClose } from 'react-icons/ai';
import EditBookForm from './EditBookForm';

const BookModal = ({ book, isOpen, onClose, toggleFavorite, isFavorite, onUpdate }) => {
  const [rating, setRating] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (book) setRating(book.rating || 0); // load rating if exists
  }, [book]);

  if (!isOpen || !book) return null;

  return (
    <>
      {!isEditing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-lg w-[500px] sm:w-[550px] md:w-[400px] p-6 relative">

            {/* Top icons */}
            <div className="absolute top-4 left-4 flex gap-4">
              <button onClick={() => toggleFavorite(book.id)}>
                {isFavorite ? (
                  <FaHeart className="text-red-500 text-2xl" />
                ) : (
                  <FaRegHeart className="text-gray-500 text-2xl" />
                )}
              </button>
              <button onClick={() => setIsEditing(true)}>
                <FiEdit2 className="text-gray-500 hover:text-gray-800 text-2xl" />
              </button>
            </div>

            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-700 hover:text-gray-900"
            >
              <AiOutlineClose />
            </button>

            {/* Book Cover */}
            <div className="flex justify-center mt-8">
              <img
                src={book.cover}
                alt={book.title}
                className="w-48 sm:w-56 md:w-60 aspect-[2/3] rounded-lg shadow-lg object-cover"
              />
            </div>

            {/* Book Details */}
            <div className="mt-4 text-center">
              <h2 className="text-lg font-bold text-gray-800 mb-2">{book.title}</h2>
              <p className="text-base text-gray-600 mb-1">Author: {book.author || 'Unknown'}</p>
              <p className="text-base text-gray-500 mb-2">Genre: {book.genre || 'N/A'}</p>

              {/* Star rating only for Finished books */}
              {book.status === 'Finished' && (
                <div className="flex justify-center gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      className={`cursor-pointer ${star <= rating ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      size={24}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {isEditing && (
        <EditBookForm
          isOpen={isEditing}
          onClose={() => setIsEditing(false)}
          bookToEdit={book}
          onSave={(updatedBook) => {
            onUpdate(updatedBook);
            setIsEditing(false);
          }}
        />
      )}
    </>
  );
};

export default BookModal;