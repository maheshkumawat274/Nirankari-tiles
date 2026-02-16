
import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  return (
    <a 
      href="https://wa.me/918890774859" 
      target="_blank" 
      rel="noreferrer"
      className="fixed bottom-8 left-8 z-50 group flex items-center"
    >
      <div className="absolute left-12 bg-white text-slate-900 px-4 py-2 rounded-full shadow-2xl border border-slate-100 text-sm font-bold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap">
        Chat with an expert
      </div>
      <div className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform relative z-10">
        <MessageCircle size={30} />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-bounce" />
      </div>
    </a>
  );
};

export default WhatsAppButton;
