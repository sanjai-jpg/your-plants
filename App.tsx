
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Orders from './pages/Orders';
import Sales from './pages/Sales';
import PlantDoctor from './pages/PlantDoctor';
import JoinUs from './pages/JoinUs';
import AboutUs from './pages/AboutUs';
import Login from './pages/Login';
import Register from './pages/Register';
import LoadingScreen from './components/LoadingScreen';
import MembershipModal from './components/MembershipModal';
import { User, Product } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isMembershipModalOpen, setIsMembershipModalOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<{product: Product, quantity: number}[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const addToCart = (product: Product) => {
    if (!user) {
      window.location.hash = '#/login';
      return;
    }
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleAuth = (email: string, name?: string) => {
    setUser({
      id: '1',
      name: name || email.split('@')[0],
      email: email,
      membership: 'None',
      wishlist: [],
      orders: []
    });
  };

  const handleMembershipPurchase = (type: 'Bronze' | 'Silver' | 'Gold') => {
    if (!user) {
      window.location.hash = '#/login';
      return;
    }
    setUser({ ...user, membership: type });
    setIsMembershipModalOpen(false);
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar 
          user={user} 
          onOpenMembership={() => setIsMembershipModalOpen(true)}
          cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
          onLogout={() => setUser(null)}
        />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              <div className="container mx-auto px-4 py-8">
                <Home wishlist={wishlist} onToggleWishlist={toggleWishlist} onAddToCart={addToCart} user={user} />
              </div>
            } />
            <Route path="/login" element={<Login onLogin={handleAuth} />} />
            <Route path="/register" element={<Register onRegister={handleAuth} />} />
            <Route path="/orders" element={
              user ? (
                <div className="container mx-auto px-4 py-8">
                  <Orders user={user} />
                </div>
              ) : <Navigate to="/login" replace />
            } />
            <Route path="/sales" element={
              user && user.membership !== 'None' ? (
                <div className="container mx-auto px-4 py-8">
                  <Sales user={user} />
                </div>
              ) : (
                <div className="container mx-auto px-4 py-8">
                  <SalesNoAccess onOpenMembership={() => setIsMembershipModalOpen(true)} isLoggedIn={!!user} />
                </div>
              )
            } />
            <Route path="/plant-doctor" element={<div className="container mx-auto px-4 py-8"><PlantDoctor /></div>} />
            <Route path="/join-us" element={<div className="container mx-auto px-4 py-8"><JoinUs /></div>} />
            <Route path="/about-us" element={<div className="container mx-auto px-4 py-8"><AboutUs /></div>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <footer className="bg-emerald-900 text-white py-12">
          <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center sm:text-left">
            <div>
              <h3 className="text-2xl font-serif mb-4">Your Plants</h3>
              <p className="text-emerald-200">Bringing nature closer to your home, one leaf at a time.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-emerald-300">
                <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <p className="text-emerald-200 text-sm mb-4">Stay updated with green tips.</p>
              <div className="flex justify-center sm:justify-start gap-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-emerald-800 p-2.5 rounded-full hover:bg-emerald-600 transition-all transform hover:scale-110" aria-label="Facebook">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
                  </svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-emerald-800 p-2.5 rounded-full hover:bg-emerald-600 transition-all transform hover:scale-110" aria-label="Instagram">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="bg-emerald-800 p-2.5 rounded-full hover:bg-emerald-600 transition-all transform hover:scale-110" aria-label="Twitter">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Newsletter</h4>
              <div className="flex flex-col gap-2">
                <input type="email" placeholder="Email address" className="bg-emerald-800 border-none rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-emerald-400 outline-none w-full text-sm" />
                <button className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-2.5 px-6 rounded-xl transition-colors shadow-lg">Join</button>
              </div>
            </div>
          </div>
          <div className="text-center mt-12 border-t border-emerald-800 pt-6 text-emerald-400 text-sm">
            © 2024 Your Plants. All rights reserved.
          </div>
        </footer>

        <MembershipModal 
          isOpen={isMembershipModalOpen} 
          onClose={() => setIsMembershipModalOpen(false)} 
          onSelect={handleMembershipPurchase}
        />
      </div>
    </Router>
  );
};

const SalesNoAccess: React.FC<{ onOpenMembership: () => void, isLoggedIn: boolean }> = ({ onOpenMembership, isLoggedIn }) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
    <div className="bg-emerald-50 p-8 rounded-2xl border border-emerald-100 max-w-lg shadow-sm">
      <div className="text-emerald-600 text-5xl mb-6">🌿</div>
      <h2 className="text-3xl font-serif text-slate-800 mb-4">Start Selling Your Plants</h2>
      <p className="text-slate-600 mb-8 leading-relaxed">
        Our marketplace for selling is exclusive to our valued members. 
        {!isLoggedIn ? ' Please log in first and then join our membership program.' : ' Join our membership program to list your own plants and reach thousands of buyers.'}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {!isLoggedIn ? (
          <button onClick={() => window.location.hash = '#/login'} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-full transition-all shadow-md hover:shadow-lg">
            Log In Now
          </button>
        ) : (
          <button onClick={onOpenMembership} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-full transition-all shadow-md hover:shadow-lg">
            View Membership Plans
          </button>
        )}
      </div>
    </div>
  </div>
);

export default App;
