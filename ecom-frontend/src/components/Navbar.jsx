import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Brand Logo Link */}
        <Link to="/" className="text-xl font-bold tracking-wider text-emerald-400 hover:text-emerald-300 transition-colors">
          CartMitra <span className="text-xs bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded ml-1">v1.0</span>
        </Link>
        
        {/* Navigation Actions */}
        <div className="flex items-center gap-4">
          <Link to="/" className="px-3 py-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors rounded hover:bg-slate-800">
            Shop
          </Link>
          <Link to="/cart" className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 text-sm font-medium rounded shadow transition-all flex items-center gap-1.5">
            <span>Cart</span>
            <span className="bg-emerald-800 px-1.5 py-0.5 text-xs rounded-full font-bold">0</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
