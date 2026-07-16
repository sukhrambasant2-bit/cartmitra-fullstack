import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const MainLayout = () => {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-900">
      {/* Header section (Bilkul intact hai purana) */}
      <header className="sticky top-0 z-50 bg-slate-950 text-white border-b border-slate-800 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link to="/" className="text-xl font-black tracking-tight bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              CartMitra
            </Link>
          </div>
          <nav className="flex items-center space-x-6">
            <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Shop
            </Link>
            <Link to="/cart" className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded-xl text-sm font-semibold transition-all active:scale-95 shadow-sm">
              <span>Cart</span>
              <span className="bg-slate-950/30 text-emerald-100 px-2 py-0.5 rounded-md text-xs font-bold min-w-[20px] text-center">
                {totalItems}
              </span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main body with React Router Outlet (Purana flow intact) */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Footer (Dynamic current year utility injected safely) */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-xs text-slate-400">
        <p>© {new Date().getFullYear()} CartMitra Store. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default MainLayout;
