import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Payment() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBook = async () => {
            try {
                const res = await axios.get(`/api/books/${id}`);
                setBook(res.data);
            } catch (err) {
                console.error("Failed to fetch book details", err);
                alert("Book not found!");
                navigate('/buy');
            } finally {
                setLoading(false);
            }
        };
        fetchBook();
    }, [id, navigate]);

    const handlePayment = (e) => {
        e.preventDefault();
        // Mock payment processing
        setLoading(true);
        setTimeout(() => {
            alert(`Payment Successful! You have purchased/rented: ${book.title}`);
            navigate('/');
        }, 1500);
    };

    if (loading) return <div className="text-center py-20">Loading transaction details...</div>;
    if (!book) return null;

    return (
        <div className="max-w-4xl mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8 text-center">Secure Checkout</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Order Summary */}
                <div className="bg-gray-50 p-6 rounded-lg h-fit">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800">Order Summary</h2>
                    <div className="flex gap-4 mb-4">
                        <img src={book.imageUrl} alt={book.title} className="w-20 h-28 object-cover rounded shadow" />
                        <div>
                            <h3 className="font-bold text-lg">{book.title}</h3>
                            <p className="text-gray-600">{book.author}</p>
                            <span className="inline-block bg-primary text-white text-xs px-2 py-1 rounded mt-2">{book.type}</span>
                        </div>
                    </div>
                    <div className="border-t pt-4">
                        <div className="flex justify-between mb-2">
                            <span>Subtotal</span>
                            <span>${book.price}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span>Tax (Estimated)</span>
                            <span>${(book.price * 0.08).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-xl mt-4 pt-4 border-t">
                            <span>Total</span>
                            <span>${(book.price * 1.08).toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Payment Form */}
                <div className="bg-white p-6 rounded-lg shadow-md border">
                    <h2 className="text-xl font-semibold mb-6">Payment Details</h2>
                    <form onSubmit={handlePayment} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
                            <input type="text" required placeholder="John Doe" className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-primary focus:outline-none" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                            <input type="text" required placeholder="0000 0000 0000 0000" className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-primary focus:outline-none" />
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                                <input type="text" required placeholder="MM/YY" className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-primary focus:outline-none" />
                            </div>
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                                <input type="text" required placeholder="123" className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-primary focus:outline-none" />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition mt-6 text-lg"
                        >
                            Buy Now (${(book.price * 1.08).toFixed(2)})
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
