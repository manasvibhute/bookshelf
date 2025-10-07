import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

const AddBookForm = ({ isOpen, onClose, onSave, darkMode }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [coverType, setCoverType] = useState('link');
  const [coverLink, setCoverLink] = useState('');
  const [coverFile, setCoverFile] = useState(null);
  const [genre, setGenre] = useState('Fiction');
  const [status, setStatus] = useState('Want to Read');
  const [rating, setRating] = useState(0);
  const [remark, setRemark] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    if (!title.trim()) {
      alert('Title is required');
      return;
    }

    const cover =
      coverType === 'link'
        ? coverLink
        : coverFile
          ? URL.createObjectURL(coverFile)
          : '';

    const newBook = {
      title,
      author,
      cover,
      genre,
      status,
      rating: status === 'Finished' ? rating : null,
      remark: status === 'Finished' ? remark : null,
    };

    if (onSave) onSave(newBook); // ✅ send book to Dashboard
    onClose(); // close modal

    // reset form
    setTitle('');
    setAuthor('');
    setCoverType('link');
    setCoverLink('');
    setCoverFile(null);
    setGenre('Fiction');
    setStatus('Want to Read');
    setRating(0);
    setRemark('');
  };


  return (
    <div
      className={`fixed inset-0 flex items-center justify-center z-50 ${darkMode ? 'bg-black/70' : 'bg-black/50'
        }`}
    >
      <div
        className={`rounded-2xl shadow-lg w-full max-w-md p-6 relative transition-colors ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'
          }`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className={`absolute top-4 right-4 ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'
            }`}
        >
          ✖
        </button>

        <h2
          className={`text-2xl font-semibold mb-4 text-center ${darkMode ? 'text-white' : 'text-gray-800'
            }`}
        >
          Add New Book
        </h2>

        {/* Form */}
        <div className="flex flex-col gap-3">
          {/* Title */}
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500 ${darkMode
              ? 'bg-gray-700 border-gray-600 placeholder-gray-300 text-white'
              : 'bg-white border-gray-300 placeholder-gray-500 text-gray-800'
              }`}
          />

          {/* Author */}
          <input
            type="text"
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className={`px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500 ${darkMode
              ? 'bg-gray-700 border-gray-600 placeholder-gray-300 text-white'
              : 'bg-white border-gray-300 placeholder-gray-500 text-gray-800'
              }`}
          />

          {/* Cover selection */}
          <div className="flex gap-2 items-center">
            <label className="flex items-center gap-1">
              <input
                type="radio"
                name="coverType"
                value="link"
                checked={coverType === 'link'}
                onChange={() => setCoverType('link')}
              />
              Link
            </label>
            <label className="flex items-center gap-1">
              <input
                type="radio"
                name="coverType"
                value="file"
                checked={coverType === 'file'}
                onChange={() => setCoverType('file')}
              />
              File
            </label>
          </div>

          {coverType === 'link' ? (
            <input
              type="text"
              placeholder="Image URL"
              value={coverLink}
              onChange={(e) => setCoverLink(e.target.value)}
              className={`px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500 ${darkMode
                ? 'bg-gray-700 border-gray-600 placeholder-gray-300 text-white'
                : 'bg-white border-gray-300 placeholder-gray-500 text-gray-800'
                }`}
            />
          ) : (
            <input
              type="file"
              accept="image/png, image/jpeg"
              onChange={(e) => setCoverFile(e.target.files[0])}
              className={`px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500 ${darkMode
                ? 'bg-gray-700 border-gray-600 text-white'
                : 'bg-white border-gray-300 text-gray-800'
                }`}
            />
          )}

          {/* Genre */}
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className={`px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500 ${darkMode
              ? 'bg-gray-700 border-gray-600 text-white'
              : 'bg-white border-gray-300 text-gray-800'
              }`}
          >
            <option>Fiction</option>
            <option>Non-Fiction</option>
            <option>Mystery</option>
            <option>Fantasy</option>
            <option>Science Fiction</option>
            <option>Biography</option>
            <option>Other</option>
          </select>

          {/* Status */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={`px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500 ${darkMode
              ? 'bg-gray-700 border-gray-600 text-white'
              : 'bg-white border-gray-300 text-gray-800'
              }`}
          >
            <option>Want to Read</option>
            <option>Reading</option>
            <option>Finished</option>
          </select>

          {/* Conditionally show for Finished */}
          {status === 'Finished' && (
            <>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    size={24}
                    className="cursor-pointer"
                    color={star <= rating ? '#facc15' : '#d1d5db'}
                    onClick={() => setRating(star)}
                  />
                ))}
              </div>
              <textarea
                placeholder="Remark"
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                className={`px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500 ${darkMode
                  ? 'bg-gray-700 border-gray-600 placeholder-gray-300 text-white'
                  : 'bg-white border-gray-300 placeholder-gray-500 text-gray-800'
                  }`}
              />
            </>
          )}

          <button
            onClick={handleSave}
            className="bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition mt-2"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddBookForm;
