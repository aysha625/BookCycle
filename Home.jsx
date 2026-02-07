import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import BookCard from '../components/BookCard';

export default function Home() {
    const [recommendedBooks, setRecommendedBooks] = useState([]);

    useEffect(() => {
        const fetchRecommendations = async () => {
            try {
                const res = await axios.get('/api/books');
                if (res.data.length > 0) {
                    // Simple recommendation algorithm: Randomly pick 3 books
                    const shuffled = [...res.data].sort(() => 0.5 - Math.random());
                    setRecommendedBooks(shuffled.slice(0, 3));
                }
            } catch (err) {
                console.error("Failed to fetch recommendations", err);
            }
        };
        fetchRecommendations();
    }, []);

    return (
        <div className="pb-20">
            <div className="text-center py-20 bg-gradient-to-b from-blue-50 to-white">
                <h1 className="text-5xl font-bold text-gray-900 mb-6">
                    Welcome to <span className="text-primary">BookCycle</span>
                </h1>
                <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                    The best place to buy, sell, and rent used books efficiently. Join our community of book lovers today!
                </p>
                <div className="flex justify-center gap-4">
                    <Link to="/buy" className="px-8 py-3 bg-primary text-white rounded text-lg font-bold hover:bg-indigo-700 transition uppercase tracking-wide">
                        Buy Now
                    </Link>
                    <Link to="/sell" className="px-8 py-3 bg-white border border-gray-300 text-gray-700 rounded text-lg font-semibold hover:bg-gray-50 transition">
                        Sell a Book
                    </Link>
                </div>
            </div>

            {/* Recommendations Section */}
            {recommendedBooks.length > 0 && (
                <div className="container mx-auto px-4 mt-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-gray-800">Recommended For You</h2>
                        <Link to="/buy" className="text-primary hover:underline">View All</Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {recommendedBooks.map(book => (
                            <BookCard key={book.id} book={book} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
