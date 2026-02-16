
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-white">NIRANKARI</span>
              <span className="text-[10px] tracking-[0.2em] text-amber-500 font-bold -mt-1">TILES & SANITARY</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Jaipur's largest showroom for premium tiles, granite, and building materials. Modern designs and durable finishes for every space.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="https://www.instagram.com/nirankaritile/" 
                target="_blank" 
                rel="noreferrer"
                className="p-2 bg-slate-800 rounded-full hover:bg-amber-600 hover:text-white transition-all"
              >
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-amber-600 hover:text-white transition-all"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-amber-600 hover:text-white transition-all"><Twitter size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-white font-serif font-bold text-lg">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/shop" className="hover:text-amber-500 transition-colors">Shop All Products</Link></li>
              <li><Link to="/locations" className="hover:text-amber-500 transition-colors">Store Locations</Link></li>
              <li><Link to="/contact" className="hover:text-amber-500 transition-colors">Contact Us</Link></li>
              <li><Link to="/about" className="hover:text-amber-500 transition-colors">Our Story</Link></li>
              <li><Link to="/wishlist" className="hover:text-amber-500 transition-colors">Wishlist</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-6">
            <h3 className="text-white font-serif font-bold text-lg">Product Range</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/shop?category=Tiles" className="hover:text-amber-500 transition-colors">Floor & Wall Tiles</Link></li>
              <li><Link to="/shop?category=Granite" className="hover:text-amber-500 transition-colors">Premium Granites</Link></li>
              <li><Link to="/shop?category=Sanitary" className="hover:text-amber-500 transition-colors">Sanitary Ware</Link></li>
              <li><Link to="/shop?category=Adhesives" className="hover:text-amber-500 transition-colors">Fixing Solutions</Link></li>
              <li><Link to="/shop" className="hover:text-amber-500 transition-colors">Luxury Bath Fittings</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-white font-serif font-bold text-lg">Newsletter</h3>
            <p className="text-sm">Subscribe to get special offers and design inspiration.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-slate-800 border-none rounded-l-md px-4 py-2 w-full focus:ring-1 focus:ring-amber-500 outline-none text-white"
              />
              <button className="bg-amber-600 text-white px-4 py-2 rounded-r-md hover:bg-amber-700 transition-colors">
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="pt-4 space-y-2">
              <div className="flex items-center gap-3 text-sm">
                <Phone size={14} className="text-amber-500" />
                <span>+91 8890774859</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail size={14} className="text-amber-500" />
                <span>info@nirankaritiles.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 Nirankari Tiles. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
            <Link to="/refund" className="hover:text-white">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
