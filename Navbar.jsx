import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    // Check auth status on mount and when storage changes
    useEffect(() => {
        const checkUser = () => {
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            } else {
                setUser(null);
            }
        };

        checkUser();
        window.addEventListener('storage', checkUser);

        // Custom event listener for same-tab login updates
        // Note: The 'storage' event usually only triggers across tabs, so we might need a custom event or context in a real app
        // But for this simple specific task, let's just use an interval or re-check on nav render if needed, 
        // OR rely on the window dispatch we added in Login.jsx to trigger a re-render if we can hook it.
        // Simplified: Just use a poll or rely on parent re-render? 
        // Better: Listen to a custom event dispatched by Login.jsx.

        // Actually, let's just poll quickly for this MVP to be robust without context
        const interval = setInterval(checkUser, 1000);

        return () => {
            window.removeEventListener('storage', checkUser);
            clearInterval(interval);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        navigate('/');
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="text-2xl font-bold text-primary">BookCycle</Link>
                    <div className="space-x-4 flex items-center">
                        <Link to="/" className="text-gray-700 hover:text-primary">Home</Link>
                        <Link to="/buy" className="text-gray-700 hover:text-primary">Buy Books</Link>
                        <Link to="/rent" className="text-gray-700 hover:text-primary">Rent Books</Link>
                        <Link to="/swap" className="text-gray-700 hover:text-primary">Swap Books</Link>
                        <Link to="/community" className="text-gray-700 hover:text-primary">Community</Link>
                        <Link to="/sell" className="px-4 py-2 bg-primary text-white rounded hover:bg-indigo-700 transition">Sell/Rent Your Book</Link>

                        {user ? (
                            <div className="flex items-center space-x-3 ml-4 border-l pl-4">
                                <Link to="/dashboard" className="text-gray-700 hover:text-primary font-medium">Dashboard</Link>
                                <span className="text-sm font-semibold text-gray-600">Hi, {user.name}</span>
                                <button onClick={handleLogout} className="text-red-500 hover:text-red-700 text-sm">Logout</button>
                            </div>
                        ) : (
                            <Link to="/login" className="text-primary font-bold hover:underline ml-4">Login</Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
