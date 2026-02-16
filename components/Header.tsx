
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Heart, Search, Phone, MapPin, ChevronDown } from 'lucide-react';
import { useApp } from '../store/context';
import { Category } from '../types';

const Header: React.FC<{ onCartOpen: () => void }> = ({ onCartOpen }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cart, wishlist, isAdmin } = useApp();
  const navigate = useNavigate();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-slate-900 text-slate-300 text-[11px] md:text-xs py-2 px-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><Phone size={12} className="text-amber-500" /> +91 8890774859</span>
          <span className="hidden md:flex items-center gap-1"><MapPin size={12} className="text-amber-500" /> Jaipur, Rajasthan</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Delivering The Best Always.</span>
          {isAdmin && <Link to="/admin" className="text-amber-500 font-bold hover:underline">Admin Panel</Link>}
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 -ml-2" onClick={() => setIsMenuOpen(true)}>
            <Menu size={24} />
          </button>

          {/* Logo */}
          <Link to="/" className="flex flex-col items-center">
            <span className="text-xl md:text-2xl font-serif font-bold tracking-tight text-slate-900">NIRANKARI</span>
            <span className="text-[8px] md:text-[10px] tracking-[0.2em] text-amber-600 font-bold -mt-1 uppercase">Tiles & Sanitary</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link to="/" className="hover:text-amber-600 transition-colors">HOME</Link>
            <div className="group relative">
              <Link to="/shop" className="flex items-center gap-1 hover:text-amber-600 transition-colors">
                SHOP <ChevronDown size={14} />
              </Link>
              <div className="absolute top-full left-0 hidden group-hover:block w-48 bg-white shadow-xl border border-slate-100 py-2">
                {Object.values(Category).map(cat => (
                  <Link key={cat} to={`/shop?category=${cat}`} className="block px-4 py-2 hover:bg-slate-50 hover:text-amber-600">
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/locations" className="hover:text-amber-600 transition-colors">LOCATIONS</Link>
            <Link to="/contact" className="hover:text-amber-600 transition-colors">CONTACT</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <button className="p-2 hover:bg-slate-50 rounded-full text-slate-600 hidden sm:block">
              <Search size={20} />
            </button>
            <button className="p-2 hover:bg-slate-50 rounded-full text-slate-600 relative">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-amber-600 text-white text-[10px] flex items-center justify-center rounded-full">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button 
              onClick={onCartOpen}
              className="p-2 hover:bg-slate-50 rounded-full text-slate-600 relative"
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-slate-900 text-white text-[10px] flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Navigation */}
      <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
        <div className={`absolute left-0 top-0 bottom-0 w-[280px] bg-white shadow-2xl transition-transform duration-300 ease-out transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-4 border-b flex justify-between items-center">
            <span className="font-serif font-bold text-lg">Menu</span>
            <button onClick={() => setIsMenuOpen(false)} className="p-1"><X size={24} /></button>
          </div>
          <div className="flex flex-col p-4 gap-6 font-medium text-slate-700">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop All Products</Link>
            <div className="pl-4 flex flex-col gap-4 border-l-2 border-slate-100">
              {Object.values(Category).map(cat => (
                <Link key={cat} to={`/shop?category=${cat}`} onClick={() => setIsMenuOpen(false)} className="text-slate-500">
                  {cat}
                </Link>
              ))}
            </div>
            <Link to="/locations" onClick={() => setIsMenuOpen(false)}>Store Locations</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact Us</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
