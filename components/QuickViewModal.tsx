
import React from 'react';
import { X, MessageCircle, Phone, ShoppingBag, Info } from 'lucide-react';
import { useApp } from '../store/context';
import { Link } from 'react-router-dom';

const QuickViewModal: React.FC = () => {
  const { quickViewProduct, closeQuickView, addToCart } = useApp();

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const whatsappNumber = "918890774859";
  const callNumber = "8890774859";
  
  const whatsappMessage = `Hi Nirankari Tiles, I'm interested in:
Product: ${product.name}
Category: ${product.category}
Price: ₹${product.price}/sqft
Please share more details.`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity" 
        onClick={closeQuickView} 
      />
      
      <div className="relative bg-white w-full max-w-4xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">
        <button 
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full text-slate-900 hover:bg-white transition-all shadow-lg"
        >
          <X size={24} />
        </button>

        {/* Product Image */}
        <div className="w-full md:w-1/2 h-[300px] md:h-auto bg-slate-100">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col">
          <div className="flex-1">
            <span className="inline-block text-[10px] font-bold tracking-[0.2em] text-amber-600 uppercase mb-2 px-3 py-1 bg-amber-50 rounded-full">
              {product.category}
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-2">
              {product.name}
            </h2>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-bold text-slate-900">₹{product.price}/sqft</span>
              {product.oldPrice && (
                <span className="text-lg text-slate-400 line-through">₹{product.oldPrice}</span>
              )}
            </div>
            
            <p className="text-slate-600 mb-8 leading-relaxed line-clamp-3">
              {product.description}
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Premium Quality Material</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>In Stock & Ready for Delivery</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <a 
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#20ba56] transition-all shadow-lg shadow-green-200"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
              <a 
                href={`tel:${callNumber}`}
                className="bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-lg"
              >
                <Phone size={20} />
                Call Now
              </a>
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={() => { addToCart(product); closeQuickView(); }}
                className="flex-1 border-2 border-slate-100 text-slate-900 py-3 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} />
                Add to Cart
              </button>
              <Link 
                to={`/product/${product.id}`}
                onClick={closeQuickView}
                className="flex-1 bg-amber-50 text-amber-700 py-3 rounded-xl font-bold hover:bg-amber-100 transition-all flex items-center justify-center gap-2"
              >
                <Info size={18} />
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
