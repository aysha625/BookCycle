import { useNavigate } from 'react-router-dom';

export default function BookCard({ book }) {
    const navigate = useNavigate();
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="h-48 bg-gray-200 flex items-center justify-center">
                {book.imageUrl ? (
                    <img src={book.imageUrl} alt={book.title} className="h-full w-full object-cover" />
                ) : (
                    <span className="text-gray-500">No Image</span>
                )}
            </div>
            <div className="p-4">
                <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">{book.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded ${book.status === 'Available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {book.status}
                    </span>
                </div>
                <p className="text-gray-600 text-sm">{book.author}</p>
                <div className="mt-4 flex justify-between items-center">
                    <span className="text-xl font-bold text-primary">${book.price}</span>
                    <button
                        onClick={() => {
                            if (book.type === 'Swap') {
                                alert(`Request sent for ${book.title}!`);
                            } else {
                                navigate(`/payment/${book.id}`);
                            }
                        }}
                        className="px-3 py-1 bg-primary text-white text-sm rounded hover:bg-indigo-700 transition"
                    >
                        {book.type === 'Rent' ? 'Rent Now' : book.type === 'Swap' ? 'Request Swap' : 'Buy Now'}
                    </button>
                    {/* <span className="text-sm text-gray-500">{book.condition}</span> */}
                </div>
                <div className="mt-2 flex justify-between text-sm text-gray-500">
                    <span>{book.condition}</span>
                    <span>For: <span className="font-medium text-gray-800">{book.type}</span></span>
                </div>
            </div>
        </div>
    );
}
