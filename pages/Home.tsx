
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Truck, Users, ArrowUpRight, MapPin, Instagram, Heart, MessageCircle } from 'lucide-react';
import { products, locations, testimonials } from '../data/mockData';
import { Category } from '../types';
import { useApp } from '../store/context';

const Home: React.FC = () => {
  const { openQuickView, wishlist, toggleWishlist } = useApp();
  const featured = products.filter(p => p.featured).slice(0, 3);

  const instaImages = [
    { src: 'https://images.unsplash.com/photo-1616486332112-4eabe3b4fe2d?auto=format&fit=crop&q=80&w=600', likes: '1.2k', comments: '45' },
    { src: 'https://images.unsplash.com/photo-1596243831776-58079059e612?auto=format&fit=crop&q=80&w=600', likes: '890', comments: '12' },
    { src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600', likes: '2.5k', comments: '120' },
    { src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=600', likes: '3.1k', comments: '88' },
    { src: 'https://images.unsplash.com/photo-1600566752355-3979ff139cb9?auto=format&fit=crop&q=80&w=600', likes: '1.5k', comments: '34' },
    { src: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=600', likes: '2.2k', comments: '56' },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000" 
            alt="Premium Interior" 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="relative h-full max-w-7xl mx-auto px-4 flex flex-col justify-center items-start space-y-8">
          <div className="space-y-4">
            <span className="inline-block px-4 py-1 rounded-full bg-amber-600/20 text-amber-500 border border-amber-600/30 font-bold tracking-[0.3em] uppercase text-xs animate-pulse">
              Jaipur's Finest Selection
            </span>
            <h1 className="text-5xl md:text-8xl font-serif text-white max-w-3xl leading-[1.1]">
              Build Spaces That <span className="text-amber-500 italic">Inspire</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-2xl max-w-2xl font-light leading-relaxed">
              Modern Designs, Durable Finish & Perfect Fit for Every Project — Only at <span className="text-white font-bold">Nirankari Tiles.</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-6 pt-4">
            <Link to="/shop" className="bg-amber-600 text-white px-10 py-5 rounded-2xl font-bold hover:bg-amber-700 transition-all shadow-2xl hover:-translate-y-1 flex items-center gap-3 text-lg">
              Shop Now <ArrowRight size={20} />
            </Link>
            <Link to="/locations" className="bg-white/10 backdrop-blur-xl text-white border border-white/20 px-10 py-5 rounded-2xl font-bold hover:bg-white/20 transition-all flex items-center gap-3 text-lg">
              Visit Showroom
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="space-y-2">
             <span className="text-amber-600 font-bold uppercase tracking-[0.3em] text-[10px]">What we offer</span>
             <h2 className="text-4xl md:text-5xl font-serif font-bold">Explore Collections</h2>
          </div>
          <div className="w-20 h-1 bg-amber-600 hidden md:block mb-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: Category.Tiles, img: 'https://images.unsplash.com/photo-1616486332112-4eabe3b4fe2d?auto=format&fit=crop&q=80&w=600', count: '500+ Luxury Designs' },
            { name: Category.Granite, img: 'https://images.unsplash.com/photo-1596243831776-58079059e612?auto=format&fit=crop&q=80&w=600', count: '100+ Exotic Shades' },
            { name: Category.Sanitary, img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600', count: 'Premium Italian Fittings' }
          ].map((cat) => (
            <Link key={cat.name} to={`/shop?category=${cat.name}`} className="group relative h-[450px] overflow-hidden rounded-[2.5rem] shadow-xl">
              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-10 left-10 text-white space-y-2">
                <span className="text-amber-500 font-bold text-xs uppercase tracking-widest">{cat.count}</span>
                <h3 className="text-4xl font-serif">{cat.name}</h3>
                <div className="flex items-center gap-2 text-sm font-bold pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-amber-500">
                  Explore Now <ArrowRight size={16} />
                </div>
              </div>
              <div className="absolute top-10 right-10 w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500">
                <ArrowUpRight size={24} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-50 py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                   <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600" alt="Interior" className="rounded-[2rem] shadow-2xl" />
                   <div className="bg-amber-600 p-8 rounded-[2rem] text-white">
                      <span className="text-5xl font-serif font-bold">100%</span>
                      <p className="font-bold mt-2">Quality Assurance Guaranteed</p>
                   </div>
                </div>
                <div className="space-y-6 pt-12">
                   <div className="bg-slate-900 p-8 rounded-[2rem] text-white">
                      <span className="text-5xl font-serif font-bold">3</span>
                      <p className="font-bold mt-2">Physical Experience Centers</p>
                   </div>
                   <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=600" alt="Showroom" className="rounded-[2rem] shadow-2xl" />
                </div>
              </div>
            </div>
            <div className="space-y-10">
              <div className="space-y-4">
                <span className="text-amber-600 font-bold uppercase tracking-[0.3em] text-xs">About Nirankari Tiles</span>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 leading-[1.2]">Delivering The Best Always.</h2>
                <p className="text-slate-600 text-xl leading-relaxed font-light">
                  Jaipur's largest architectural tile house. We don't just sell building materials; we help you curate the aesthetic of your dreams.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: <ShieldCheck className="text-amber-600" />, title: 'Imported Materials', desc: 'Direct sourcing from international plants.' },
                  { icon: <Truck className="text-amber-600" />, title: 'Priority Dispatch', desc: 'Swift logistics for large scale projects.' },
                  { icon: <Users className="text-amber-600" />, title: 'Curated Design', desc: 'Personalized consultation for your space.' },
                  { icon: <Star className="text-amber-600" />, title: 'Exclusive Range', desc: 'Designs you won\'t find anywhere else.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-5 group">
                    <div className="flex-shrink-0 w-14 h-14 bg-white shadow-xl rounded-2xl flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-all duration-300">{item.icon}</div>
                    <div className="pt-2">
                      <h4 className="font-bold text-slate-900 text-lg">{item.title}</h4>
                      <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-16">
          <div className="space-y-2">
            <span className="text-amber-600 font-bold uppercase tracking-[0.3em] text-[10px]">Curated Picks</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">New Arrivals</h2>
          </div>
          <Link to="/shop" className="bg-slate-50 hover:bg-slate-100 text-slate-900 px-8 py-3 rounded-full font-bold flex items-center gap-2 transition-all">
            View Shop <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {featured.map(product => (
            <div key={product.id} className="group flex flex-col">
              <div className="aspect-[4/5] bg-slate-100 rounded-[2.5rem] overflow-hidden relative shadow-lg">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 cursor-pointer" 
                  onClick={() => openQuickView(product)}
                />
                
                {/* Wishlist Button Added Here */}
                <button 
                  onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
                  className={`absolute top-6 right-6 p-3 rounded-full backdrop-blur-md shadow-xl transition-all z-10 ${wishlist.includes(product.id) ? 'bg-amber-600 text-white' : 'bg-white/80 text-slate-900 hover:bg-white'}`}
                >
                  <Heart size={20} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
                </button>

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-8">
                  <button 
                    onClick={() => openQuickView(product)}
                    className="w-full bg-white text-slate-900 py-4 rounded-2xl font-bold shadow-2xl hover:bg-amber-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-500"
                  >
                    Quick View
                  </button>
                </div>
                {product.oldPrice && (
                   <div className="absolute top-6 left-6 bg-red-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full shadow-lg">OFFER</div>
                )}
              </div>
              <div className="mt-8 text-center px-4 space-y-2">
                <span className="text-[10px] text-amber-600 font-bold uppercase tracking-[0.3em]">{product.category}</span>
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-serif text-2xl group-hover:text-amber-600 transition-colors font-bold">{product.name}</h3>
                </Link>
                <div className="flex items-center justify-center gap-3">
                  <span className="font-bold text-slate-900 text-xl">₹{product.price}/sqft</span>
                  {product.oldPrice && <span className="text-slate-400 line-through">₹{product.oldPrice}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Locations Summary */}
      <section className="max-w-7xl mx-auto px-4 bg-slate-900 rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-10 md:p-20 space-y-12 flex flex-col justify-center">
            <div className="space-y-4">
              <span className="text-amber-500 font-bold uppercase tracking-[0.3em] text-xs">Our Network</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">Visit Our Showrooms</h2>
            </div>
            <div className="space-y-8">
              {locations.map((loc) => (
                <div key={loc.id} className="flex gap-6 group cursor-default">
                  <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-amber-500 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300">
                    <MapPin size={28} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-white font-bold text-xl">{loc.name}</h4>
                    <p className="text-slate-400 text-sm max-w-xs font-light">{loc.address}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/locations" className="inline-flex items-center gap-3 bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold hover:bg-amber-600 hover:text-white transition-all self-start shadow-xl">
              Get Location Details <ArrowRight size={20} />
            </Link>
          </div>
          <div className="h-[500px] lg:h-auto grayscale-[0.3] hover:grayscale-0 transition-all duration-700">
            <iframe 
              src={locations[0].mapUrl}
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              title="Store Map"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-16 space-y-4">
          <span className="text-amber-600 font-bold uppercase tracking-[0.3em] text-xs">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold">Trusted by Thousands</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-50 space-y-6 relative group hover:-translate-y-2 transition-transform duration-500">
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} className="fill-amber-500 text-amber-500" />)}
              </div>
              <p className="text-slate-600 text-lg leading-relaxed italic font-light">"{t.text}"</p>
              <div className="pt-4 border-t border-slate-50 flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 font-bold">
                   {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-xs text-amber-600 uppercase font-bold tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Feed Integration */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16 text-center md:text-left">
            <div className="space-y-2">
               <span className="text-amber-600 font-bold uppercase tracking-[0.3em] text-xs">Live Updates</span>
               <h2 className="text-4xl md:text-5xl font-serif font-bold">Showroom Stories</h2>
            </div>
            <a 
              href="https://www.instagram.com/nirankaritile/" 
              target="_blank" 
              rel="noreferrer"
              className="group flex flex-col items-center md:items-end"
            >
              <div className="flex items-center gap-3 bg-white px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-slate-100">
                <Instagram size={24} className="text-pink-600" />
                <span className="text-slate-900 font-bold text-lg">@nirankaritile</span>
                <ArrowUpRight size={18} className="text-slate-400 group-hover:text-pink-600 transition-colors" />
              </div>
              <p className="text-slate-400 text-xs mt-3 uppercase tracking-widest font-bold">Follow for design inspiration</p>
            </a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instaImages.map((img, i) => (
              <a 
                key={i} 
                href="https://www.instagram.com/nirankaritile/" 
                target="_blank" 
                rel="noreferrer"
                className="aspect-square bg-slate-200 overflow-hidden relative group rounded-3xl shadow-lg"
              >
                <img src={img.src} alt={`Feed ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4 text-white p-4 text-center">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 font-bold"><Heart size={18} className="fill-white" /> {img.likes}</div>
                    <div className="flex items-center gap-1.5 font-bold"><MessageCircle size={18} className="fill-white" /> {img.comments}</div>
                  </div>
                  <Instagram size={32} className="mt-2" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
