import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, ShoppingBag, Heart, Search, LayoutGrid, List, X } from 'lucide-react';
import { products } from '../data/mockData';
import { Category } from '../types';
import { useApp } from '../store/context';

const Shop: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { addToCart, wishlist, toggleWishlist, openQuickView } = useApp();
  
  const [activeCategory, setActiveCategory] = useState<string>(
    searchParams.get('category') || 'All'
  );
  const [priceRange, setPriceRange] = useState<number>(500);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  // Lock body scroll on mobile sidebar open
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isSidebarOpen]);

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        const matchesCategory =
          activeCategory === 'All' || p.category === activeCategory;
        const matchesPrice = p.price <= priceRange;
        const matchesSearch = p.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

        return matchesCategory && matchesPrice && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        return 0;
      });
  }, [activeCategory, priceRange, searchQuery, sortBy]);

  const categories = ['All', ...Object.values(Category)];

  const renderSidebarContent = () => (
    <div className="space-y-10">
      {/* Search */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm uppercase tracking-widest">
          <Search size={14} className="text-amber-600" /> Search
        </h3>
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-amber-500/20 outline-none"
        />
      </div>

      {/* Categories */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-900 text-sm uppercase tracking-widest">
          Categories
        </h3>
        <div className="flex flex-col gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setIsSidebarOpen(false);
              }}
              className={`text-left text-sm py-2 px-3 rounded-lg transition-all ${
                activeCategory === cat
                  ? 'bg-amber-600 text-white font-bold'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-slate-900 text-sm uppercase tracking-widest">
            Price Range
          </h3>
          <span className="text-xs font-bold text-amber-600">
            ₹{priceRange}
          </span>
        </div>

        <input
          type="range"
          min="10"
          max="1000"
          step="10"
          value={priceRange}
          onChange={(e) => setPriceRange(parseInt(e.target.value))}
          className="w-full accent-amber-600"
        />
      </div>

      {/* Promo */}
      <div className="bg-slate-900 p-6 rounded-2xl text-white">
        <h4 className="text-lg font-serif font-bold mb-2">
          Need a quote for large quantities?
        </h4>
        <p className="text-xs text-slate-400 mb-4">
          Contact us for wholesale pricing on bulk orders.
        </p>
        <Link
          to="/contact"
          className="inline-block text-xs font-bold bg-amber-600 px-4 py-2 rounded-full hover:bg-amber-700"
        >
          Get Quote
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="bg-slate-900 py-12 md:py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1616486332112-4eabe3b4fe2d?auto=format&fit=crop&q=80&w=1200"
            className="w-full h-full object-cover"
            alt="Background"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif text-white font-bold mb-4">
            Our Collections
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Mobile Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white p-4 rounded-xl font-bold"
            >
              <Filter size={18} /> Filters
            </button>
          </div>

          {/* Mobile Sidebar */}
          {isSidebarOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-black/60"
                onClick={() => setIsSidebarOpen(false)}
              />
              <div className="absolute left-0 top-0 bottom-0 w-[85%] max-w-sm bg-white p-8 overflow-y-auto shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="font-serif font-bold text-2xl">
                    Refine By
                  </h3>
                  <button
                    onClick={() => setIsSidebarOpen(false)}
                    className="p-2 bg-slate-100 rounded-full"
                  >
                    <X size={20} />
                  </button>
                </div>
                {renderSidebarContent()}
              </div>
            </div>
          )}

          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-72">
            <div className="sticky top-28">
              {renderSidebarContent()}
            </div>
          </aside>

          {/* Products */}
          <main className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  className="group flex flex-col bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-2xl transition"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-slate-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition"
                      onClick={() => openQuickView(product)}
                    />

                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist(product.id);
                      }}
                      className={`absolute top-4 right-4 p-2.5 rounded-full ${
                        wishlist.includes(product.id)
                          ? 'bg-amber-600 text-white'
                          : 'bg-white text-slate-900'
                      }`}
                    >
                      <Heart
                        size={18}
                        fill={
                          wishlist.includes(product.id)
                            ? 'currentColor'
                            : 'none'
                        }
                      />
                    </button>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-serif text-xl font-bold text-slate-900 mb-4">
                      {product.name}
                    </h3>

                    <div className="mt-auto flex items-center justify-between">
                      <p className="text-lg font-bold text-slate-900">
                        ₹{product.price}
                      </p>

                      <button
                        onClick={() => addToCart(product)}
                        className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center hover:bg-amber-600 transition"
                      >
                        <ShoppingBag size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>

        </div>
      </div>
    </div>
  );
};

export default Shop;
