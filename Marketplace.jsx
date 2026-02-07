import { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';

export default function Marketplace({ type }) {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        // In a real app we'd filter on the backend, but for MVP we filter here
        const fetchBooks = async () => {
            try {
                const res = await axios.get('/api/books');
                let filtered = type ? res.data.filter(b => b.type === type) : res.data;

                if (searchQuery) {
                    const query = searchQuery.toLowerCase();
                    filtered = filtered.filter(b =>
                        b.title.toLowerCase().includes(query) ||
                        b.author.toLowerCase().includes(query)
                    );
                }

                setBooks(filtered);
            } catch (err) {
                console.error("Failed to fetch books", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBooks();
    }, [type, searchQuery]);

    return (
        <div>
            <div className="flex flex-col md:flex-row justify-between items-center mb-6">
                <h2 className="text-3xl font-bold">{type === 'Buy' ? 'Books for Sale' : 'Books for Rent'}</h2>
                <div className="mt-4 md:mt-0 w-full md:w-1/3">
                    <input
                        type="text"
                        placeholder="Search by title or author..."
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {books.map(book => (
                        <BookCard key={book._id} book={book} />
                    ))}
                </div>
            )}
            {!loading && books.length === 0 && (
                <p className="text-gray-500">No books found in this category.</p>
            )}
        </div>
    );
}
