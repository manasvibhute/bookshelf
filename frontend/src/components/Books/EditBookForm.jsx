import React, { useState, useEffect } from 'react';
import { FaStar } from 'react-icons/fa';

const EditBookForm = ({ isOpen, onClose, bookToEdit, onSave }) => {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [coverType, setCoverType] = useState('link');
    const [coverLink, setCoverLink] = useState('');
    const [coverFile, setCoverFile] = useState(null);
    const [genre, setGenre] = useState('Fiction');
    const [status, setStatus] = useState('Want to Read');
    const [rating, setRating] = useState(0);
    const [remark, setRemark] = useState('');

    useEffect(() => {
        if (bookToEdit) {
            setTitle(bookToEdit.title || '');
            setAuthor(bookToEdit.author || '');
            setCoverLink(bookToEdit.cover || '');
            setCoverType('link'); // you can add file support later
            setGenre(bookToEdit.genre || 'Fiction');
            setStatus(bookToEdit.status || 'Want to Read');
            setRating(bookToEdit.rating || 0);
            setRemark(bookToEdit.remark || '');
        }
    }, [bookToEdit]);

    if (!isOpen || !bookToEdit) return null;

    const handleSave = () => {
        let cover = coverType === 'link' ? coverLink : coverFile ? URL.createObjectURL(coverFile) : '';
        const updatedBook = {
            ...bookToEdit,
            title,
            author,
            cover,
            genre,
            status,
            rating: status === 'Finished' ? rating : 0,
            remark: status === 'Finished' ? remark : '',
        };
        onSave(updatedBook);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-lg w-[400px] p-6 relative">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-700 hover:text-gray-900"
                >
                    ✖
                </button>

                <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Edit Book</h2>

                <div className="flex flex-col gap-3">
                    <input
                        type="text"
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                        type="text"
                        placeholder="Author"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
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
                            className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    ) : (
                        <input
                            type="file"
                            accept="image/png, image/jpeg"
                            onChange={(e) => setCoverFile(e.target.files[0])}
                            className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    )}

                    <select
                        value={genre}
                        onChange={(e) => setGenre(e.target.value)}
                        className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                        <option>Fiction</option>
                        <option>Non-Fiction</option>
                        <option>Mystery</option>
                        <option>Fantasy</option>
                        <option>Science Fiction</option>
                        <option>Biography</option>
                        <option>Other</option>
                    </select>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                        <option>Want to Read</option>
                        <option>Reading</option>
                        <option>Finished</option>
                    </select>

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
                                className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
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

export default EditBookForm;
