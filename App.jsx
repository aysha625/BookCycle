import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import AddBook from './pages/AddBook';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Community from './pages/Community';
import Payment from './pages/Payment';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50 text-gray-900">
                <Navbar />
                <main className="container mx-auto px-4 py-8">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/buy" element={<Marketplace type="Buy" />} />
                        <Route path="/rent" element={<Marketplace type="Rent" />} />
                        <Route path="/swap" element={<Marketplace type="Swap" />} />
                        <Route path="/sell" element={<AddBook />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/community" element={<Community />} />
                        <Route path="/payment/:id" element={<Payment />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
