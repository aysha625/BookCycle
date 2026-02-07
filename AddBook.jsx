import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AddBook() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '', author: '', price: '', condition: 'Good', type: 'Buy', description: '', imageUrl: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/books', formData);
            alert('Book listed successfully!');
            navigate(formData.type === 'Buy' ? '/buy' : formData.type === 'Swap' ? '/swap' : '/rent');
        } catch (err) {
            alert('Failed to list book');
            console.error(err);
        }
    };

    return (
        <div className="max-w-xl mx-auto bg-white p-8 rounded shadow">
            <h2 className="text-2xl font-bold mb-6">List Your Book</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Book Title</label>
                    <input type="text" name="title" required className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2 border" onChange={handleChange} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Author</label>
                    <input type="text" name="author" required className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2 border" onChange={handleChange} />
                </div>
                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700">Price ($)</label>
                        <input type="number" name="price" required className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2 border" onChange={handleChange} />
                    </div>
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700">Listing Type</label>
                        <select name="type" className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2 border" onChange={handleChange}>
                            <option value="Buy">Sell (For Sale)</option>
                            <option value="Rent">Rent Out</option>
                            <option value="Swap">Swap (Trade)</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Condition</label>
                    <select name="condition" className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2 border" onChange={handleChange}>
                        <option value="New">New</option>
                        <option value="Like New">Like New</option>
                        <option value="Good">Good</option>
                        <option value="Used">Used</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Image URL (Optional)</label>
                    <input type="text" name="imageUrl" className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2 border" onChange={handleChange} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea name="description" className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2 border" rows="3" onChange={handleChange}></textarea>
                </div>
                <button type="submit" className="w-full bg-primary text-white py-2 px-4 rounded hover:bg-indigo-700 transition">List Book</button>
            </form>
        </div>
    );
}
