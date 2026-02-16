
import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Share2, Ruler, Star, CheckCircle2, MessageCircle, ChevronRight, ArrowLeft } from 'lucide-react';
import { products } from '../data/mockData';
import { useApp } from '../store/context';

const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-serif font-bold mb-4">Product Not Found</h2>
        <Link to="/shop" className="bg-slate-900 text-white px-8 py-3 rounded-xl">Back to Shop</Link>
      </div>
    );
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleWhatsAppInquiry = () => {
    const message = `Hi Nirankari Tiles, I'm interested in the ${product.name} (Price: ₹${product.price}/sqft). Please provide more details.`;
    window.open(`https://wa.me/918890774859?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-slate-50 border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
            <Link to="/" className="hover:text-amber-600 transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link to="/shop" className="hover:text-amber-600 transition-colors">Shop</Link>
            <ChevronRight size={14} />
            <span className="text-slate-900">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Images Section */}
          <div className="space-y-4">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-slate-100 shadow-sm relative group">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              <button 
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-6 right-6 p-3 rounded-full shadow-xl transition-all ${wishlist.includes(product.id) ? 'bg-amber-600 text-white' : 'bg-white text-slate-900'}`}
              >
                <Heart size={20} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="aspect-square rounded-xl bg-slate-100 overflow-hidden cursor-pointer hover:ring-2 ring-amber-600 transition-all opacity-70 hover:opacity-100">
                  <img src={`https://picsum.photos/seed/${product.id + i}/400/400`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <div className="border-b pb-8">
              <span className="inline-block text-xs font-bold tracking-[0.2em] text-amber-600 uppercase mb-4 px-3 py-1 bg-amber-50 rounded-full">{product.category}</span>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-amber-500 text-amber-500" />)}
                  <span className="text-sm font-bold ml-2">4.9 (12 reviews)</span>
                </div>
                <span className="h-4 w-px bg-slate-200" />
                <span className="text-sm font-bold text-green-600 flex items-center gap-1">
                  <CheckCircle2 size={16} /> In Stock
                </span>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="text-3xl font-bold text-slate-900">₹{product.price}/sqft</span>
                {product.oldPrice && (
                  <>
                    <span className="text-xl text-slate-400 line-through">₹{product.oldPrice}</span>
                    <span className="bg-red-50 text-red-600 text-xs font-bold px-3 py-1 rounded-full">Save {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%</span>
                  </>
                )}
              </div>
            </div>

            <div className="py-8 space-y-8">
              {/* Product Features */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                  <Ruler className="text-amber-600" size={20} />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Dimensions</p>
                    <p className="text-sm font-bold text-slate-900">{product.size || 'Varies'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                  <ShieldCheck className="text-amber-600" size={20} />
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Finish Type</p>
                    <p className="text-sm font-bold text-slate-900">{product.finish || 'Polished'}</p>
                  </div>
                </div>
              </div>

              <p className="text-slate-600 leading-relaxed text-lg italic">
                "{product.description}"
              </p>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center border-2 border-slate-100 rounded-2xl p-1 bg-slate-50">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-white rounded-xl transition-all"><Minus size={18} /></button>
                  <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-white rounded-xl transition-all"><Plus size={18} /></button>
                </div>
                <button 
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 bg-slate-900 text-white py-4 px-8 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-3 shadow-xl active:scale-[0.98]"
                >
                  <ShoppingBag size={20} /> Add to Cart
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleWhatsAppInquiry}
                  className="flex-1 border-2 border-green-600 text-green-700 py-4 px-8 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-green-600 hover:text-white transition-all"
                >
                  <MessageCircle size={20} /> Inquiry on WhatsApp
                </button>
                <button className="p-4 border-2 border-slate-100 rounded-2xl text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all">
                  <Share2 size={24} />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-8 border-t">
              <div className="flex gap-8 border-b">
                {['description', 'specifications', 'shipping'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 text-xs font-bold uppercase tracking-widest transition-all relative ${activeTab === tab ? 'text-amber-600' : 'text-slate-400 hover:text-slate-900'}`}
                  >
                    {tab}
                    {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-600" />}
                  </button>
                ))}
              </div>
              <div className="py-6 text-slate-600 leading-relaxed text-sm">
                {activeTab === 'description' && (
                  <div className="space-y-4">
                    <p>Designed for the modern home, the {product.name} brings a touch of elegance and sophistication to any room. Crafted using state-of-the-art technology, these {product.category.toLowerCase()} are as durable as they are beautiful.</p>
                    <ul className="space-y-2 list-disc pl-5">
                      <li>Heat and scratch resistant surface</li>
                      <li>Easy to clean and maintain</li>
                      <li>High gloss mirror-like finish</li>
                      <li>Perfect for both residential and commercial projects</li>
                    </ul>
                  </div>
                )}
                {activeTab === 'specifications' && (
                  <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                    <div className="flex justify-between border-b py-2"><span className="text-slate-400">Material</span><span className="font-medium text-slate-900">Vitrified</span></div>
                    <div className="flex justify-between border-b py-2"><span className="text-slate-400">Size</span><span className="font-medium text-slate-900">{product.size}</span></div>
                    <div className="flex justify-between border-b py-2"><span className="text-slate-400">Thickness</span><span className="font-medium text-slate-900">9mm</span></div>
                    <div className="flex justify-between border-b py-2"><span className="text-slate-400">Coverage</span><span className="font-medium text-slate-900">1.44 sqm/box</span></div>
                  </div>
                )}
                {activeTab === 'shipping' && (
                  <p>We deliver across Rajasthan and major cities in India. Shipping costs are calculated based on weight and distance from our Jaipur showrooms. Professional tile-installation services available upon request.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-24">
          <h2 className="text-3xl font-serif font-bold mb-12">You may also like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {related.map(p => (
              <Link key={p.id} to={`/product/${p.id}`} className="group space-y-4">
                <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100">
                  <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-amber-600 transition-colors">{p.name}</h3>
                  <p className="text-amber-600 font-bold">₹{p.price}/sqft</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Plus = ({ size }: { size: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const Minus = ({ size }: { size: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const ShieldCheck = ({ size, className }: { size: number, className: string }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>;

export default ProductDetails;
