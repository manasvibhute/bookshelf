import React from 'react';
import { useNavigate } from 'react-router-dom';

const books = [
    { id: 1, cover: 'https://th.bing.com/th/id/OIP.0qxWWiv5uAS-T2OK11jpawHaLZ?r=0&rs=1&pid=ImgDetMain&cb=idpwebp1&o=7&rm=3', alt: 'The Last Four Things' }, // Top Left (Original)
    { id: 2, cover: 'https://marketplace.canva.com/EAFXKFIDad4/1/0/1003w/canva-brown-mystery-novel-book-cover-cSu1pdo96zA.jpg', alt: 'Pencil' }, // Top Right (Original)
    { id: 3, cover: 'https://i.pinimg.com/originals/ec/56/6c/ec566cd3279d74143efe432d0647f44b.jpg', alt: 'The Three Month Rule' }, // Bottom Left (Original)
    { id: 4, cover: 'https://static-cse.canva.com/blob/142533/Red-and-Beige-Cute-Illustration-Young-Adult-Book-Cover.jpg', alt: 'The Prince & The Potter' }, // Bottom Right (Original)
    // New Books for the extended view
    { id: 5, cover: 'https://tse4.mm.bing.net/th/id/OIP.su1bQjOBMuzCMUYLxrKI6QHaLH?rs=1&pid=ImgDetMain&o=7&rm=3', alt: 'Adventure' }, // Far Left Top
    { id: 6, cover: 'https://tse3.mm.bing.net/th/id/OIP.U08BZNIxJWmh0fs6yuqTzQHaLX?rs=1&pid=ImgDetMain&o=7&rm=3', alt: 'Mystery' }, // Far Left Bottom
    { id: 7, cover: 'https://tse1.mm.bing.net/th/id/OIP.-UDx0FflO4oXWipChrFoGwHaL1?rs=1&pid=ImgDetMain&o=7&rm=3', alt: 'Sci-Fi' }, // Far Right Top
    { id: 8, cover: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1566742512i/41150487.jpg', alt: 'Fantasy' }, // Far Right Bottom
];

// Helper component for book covers
const BookCover = ({ cover, alt, className = '' }) => (
    <div className={`absolute w-[150px] sm:w-[200px] aspect-[2/3] rounded-xl shadow-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300 ${className}`}>
        <img src={cover} alt={alt} className="w-full h-full object-cover" />
    </div>
);

export default function BookShelfApp() {
    const navigate = useNavigate();

    const handleGetStarted = () => {
        const currentUser = JSON.parse(localStorage.getItem('user'));
        if (currentUser?.id) {
            navigate('/dashboard');
        } else {
            navigate('/auth/login');
        }
    };

    return (
        <div className="w-full h-screen overflow-hidden bg-gradient-to-br from-purple-500 via-purple-700 to-pink-500 flex justify-center items-center relative">

            {/* Container for all absolute elements */}
            <div className="relative w-full h-full max-w-7xl">

                {/* --- ORIGINAL FOUR BOOK COVERS (Adjusted) --- */}

                {/* Top Left (Moved further up/left) */}
                <BookCover
                    cover={books[0].cover}
                    alt={books[0].alt}
                    className="top-[5%] left-[calc(50%-350px)] lg:left-[calc(50%-400px)] z-10"
                />

                {/* Top Right (Moved further up/right to match the left) */}
                <BookCover
                    cover={books[1].cover}
                    alt={books[1].alt}
                    className="top-[5%] right-[calc(50%-350px)] lg:right-[calc(50%-400px)] z-10"
                />

                {/* Bottom Left */}
                <BookCover
                    cover={books[2].cover}
                    alt={books[2].alt}
                    className="bottom-[10%] left-[calc(50%-350px)] lg:left-[calc(50%-400px)] z-10"
                />

                {/* Bottom Right */}
                <BookCover
                    cover={books[3].cover}
                    alt={books[3].alt}
                    className="bottom-[10%] right-[calc(50%-350px)] lg:right-[calc(50%-400px)] z-10"
                />

                {/* --- NEW FOUR BOOK COVERS (Large Screen Only) --- */}

                {/* Far Left Top (ID 5) */}
                <BookCover
                    cover={books[4].cover}
                    alt={books[4].alt}
                    className="hidden lg:block top-[5%] left-[calc(50%-720px)] z-0"
                />

                {/* Far Left Bottom (ID 6) */}
                <BookCover
                    cover={books[5].cover}
                    alt={books[5].alt}
                    className="hidden lg:block bottom-[10%] left-[calc(50%-720px)] z-0"
                />

                {/* Far Right Top (ID 7) */}
                <BookCover
                    cover={books[6].cover}
                    alt={books[6].alt}
                    className="hidden lg:block top-[5%] right-[calc(50%-720px)] z-0 opacity-80"
                />

                {/* Far Right Bottom (ID 8) */}
                <BookCover
                    cover={books[7].cover}
                    alt={books[7].alt}
                    className="hidden lg:block bottom-[10%] right-[calc(50%-720px)] z-0 opacity-70"
                />

                {/* Center overlay card - Vertical rectangle */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                    bg-white/95 backdrop-blur-sm p-10 rounded-2xl text-center shadow-2xl 
                    w-64 h-82 max-w-sm z-30 flex flex-col justify-center">
                    <h1 className="text-4xl font-serif text-gray-800 mb-4">BookShelf</h1>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        Track your reading. Reflect your journey.<br />
                        Your personal bookshelf, anytime, anywhere.
                    </p>
                    <button
                        onClick={handleGetStarted}
                        className="bg-orange-700 hover:bg-orange-800 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition-all duration-300 self-center mt-auto"
                    >
                        Get Started
                    </button>
                </div>

            </div>
        </div>
    );
}