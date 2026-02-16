
import React, { useState } from 'react';
import { MapPin, Phone, Clock, ArrowRight, Navigation } from 'lucide-react';
import { locations } from '../data/mockData';

const Locations: React.FC = () => {
  const [activeLoc, setActiveLoc] = useState(locations[0]);

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-white border-b py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">Our Showrooms</h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Experience the grandeur of our collections across 3 massive stores in Rajasthan. 
            Visit us for expert consultations and touch-and-feel of premium materials.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* List */}
          <div className="space-y-4">
            {locations.map((loc) => (
              <button 
                key={loc.id}
                onClick={() => setActiveLoc(loc)}
                className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 ${activeLoc.id === loc.id ? 'bg-white shadow-xl border-amber-600 ring-1 ring-amber-600' : 'bg-white/50 border-slate-200 hover:border-slate-300 shadow-sm'}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-2 rounded-lg ${activeLoc.id === loc.id ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    <MapPin size={24} />
                  </div>
                  {activeLoc.id === loc.id && <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-1 rounded">ACTIVE VIEW</span>}
                </div>
                <h3 className="font-serif font-bold text-xl text-slate-900">{loc.name}</h3>
                <p className="text-sm text-slate-500 mt-2 mb-4 leading-relaxed">{loc.address}</p>
                <div className="space-y-2 border-t pt-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                    <Phone size={14} className="text-amber-600" />
                    +91 {loc.phone}
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                    <Clock size={14} className="text-amber-600" />
                    Open: 9:00 AM - 8:00 PM
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Map & Detail */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-4 rounded-3xl shadow-xl border border-slate-100 h-[400px] md:h-[600px] overflow-hidden relative group">
              <iframe 
                src={activeLoc.mapUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                className="grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
              ></iframe>
              <div className="absolute bottom-8 right-8">
                <a 
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(activeLoc.address)}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-slate-900 text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 shadow-2xl hover:bg-amber-600 transition-all hover:scale-105"
                >
                  <Navigation size={18} />
                  Get Directions
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <h2 className="text-2xl font-serif font-bold">Why visit this showroom?</h2>
                <ul className="space-y-3">
                  {[
                    'Live experience centers for bathrooms',
                    'Customizable design consultations',
                    'Instant sample availability',
                    'Direct delivery orchestration'
                  ].map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-600">
                      <div className="w-1.5 h-1.5 bg-amber-600 rounded-full" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className="bg-amber-600/10 text-amber-700 px-6 py-2 rounded-lg font-bold hover:bg-amber-600 hover:text-white transition-all">
                  Book A Call With Expert
                </button>
              </div>
              <div className="h-48 rounded-2xl overflow-hidden shadow-inner">
                <img src={activeLoc.image} alt={activeLoc.name} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Locations;
