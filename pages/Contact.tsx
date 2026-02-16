
import React from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Contact Banner */}
      <div className="bg-slate-900 py-24 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-serif text-white font-bold mb-6">Let's Build Something Great</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Have questions about a project or need a custom quote? Our dedicated team is ready to assist you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                <Phone size={28} />
              </div>
              <h3 className="font-bold text-xl mb-2">Call Us Directly</h3>
              <p className="text-slate-500 mb-6">Available 9am to 8pm daily</p>
              <a href="tel:8890774859" className="text-2xl font-serif font-bold text-slate-900 hover:text-amber-600 transition-colors">+91 8890774859</a>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                <Mail size={28} />
              </div>
              <h3 className="font-bold text-xl mb-2">Email Inquiries</h3>
              <p className="text-slate-500 mb-6">We respond within 24 hours</p>
              <a href="mailto:info@nirankaritiles.com" className="font-bold text-slate-900 hover:text-amber-600 transition-colors">info@nirankaritiles.com</a>
            </div>

            <div className="bg-slate-900 p-8 rounded-3xl shadow-xl text-white flex flex-col items-center text-center group">
              <div className="w-14 h-14 bg-amber-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-amber-600/20 group-hover:scale-110 transition-transform">
                <MessageCircle size={28} />
              </div>
              <h3 className="font-bold text-xl mb-2">WhatsApp Support</h3>
              <p className="text-slate-400 mb-6">Quick chat for small queries</p>
              <a 
                href="https://wa.me/918890774859" 
                target="_blank" 
                rel="noreferrer"
                className="bg-white text-slate-900 px-8 py-3 rounded-xl font-bold hover:bg-amber-600 hover:text-white transition-all"
              >
                Chat Now
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-slate-50">
              <h2 className="text-3xl font-serif font-bold mb-8">Send a Message</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="your@email.com"
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">How can we help?</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about your project requirements..."
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 focus:ring-1 focus:ring-amber-500 outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-amber-600 transition-all flex items-center justify-center gap-2 group shadow-xl"
                >
                  Send Inquiry
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
