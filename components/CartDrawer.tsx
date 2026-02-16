
import React from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../store/context';
import { useNavigate } from 'react-router-dom';

const CartDrawer: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity } = useApp();
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckoutWhatsApp = () => {
    const whatsappNumber = "918890774859";
    const cartDetails = cart.map(item => `- ${item.name} (${item.quantity} units) @ ₹${item.price}/sqft`).join('%0A');
    const message = `Hi Nirankari Tiles, I want to inquire about my cart:%0A%0A${cartDetails}%0A%0A*Total Estimated Value: ₹${subtotal}*%0APlease confirm availability and delivery time.`;
    
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <>
      <div className={`fixed inset-0 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
        <div className={`absolute right-0 top-0 bottom-0 w-full max-w-[400px] bg-white shadow-2xl transition-transform duration-300 ease-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
          
          <div className="p-4 md:p-6 border-b flex justify-between items-center">
            <h2 className="text-xl font-serif font-bold flex items-center gap-2 text-slate-900">
              <ShoppingBag size={20} className="text-amber-600" />
              Your Selection
            </h2>
            <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                  <ShoppingBag size={32} />
                </div>
                <div>
                  <p className="text-lg font-medium text-slate-900">Your selection is empty</p>
                  <p className="text-sm text-slate-500">Add some premium materials to get a quote.</p>
                </div>
                <button 
                  onClick={() => { onClose(); navigate('/shop'); }}
                  className="bg-slate-900 text-white px-8 py-3 rounded-xl hover:bg-amber-600 transition-all font-bold"
                >
                  Browse Shop
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex gap-4 group animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="w-20 h-20 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{item.name}</h3>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mt-0.5">{item.category}</p>
                    <div className="flex justify-between items-center mt-3">
                      <div className="flex items-center bg-slate-50 rounded-lg p-0.5 border border-slate-100">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-white hover:shadow-sm rounded-md transition-all"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3 text-xs font-bold w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-white hover:shadow-sm rounded-md transition-all"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-slate-900">₹{item.price * item.quantity}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-6 border-t bg-slate-50 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-slate-500 text-sm">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-slate-900 font-bold text-xl pt-2 border-t border-slate-200">
                  <span>Total Est.</span>
                  <span className="text-amber-600">₹{subtotal}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-3">
                <button 
                  onClick={handleCheckoutWhatsApp}
                  className="w-full bg-[#25D366] text-white h-14 rounded-2xl flex items-center justify-center gap-3 hover:bg-[#20ba56] transition-all shadow-lg shadow-green-100 font-bold text-lg"
                >
                  <MessageCircle size={22} />
                  Inquiry on WhatsApp
                </button>
                <a 
                  href="tel:8890774859"
                  className="w-full bg-slate-900 text-white h-14 rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-lg font-bold text-lg"
                >
                  <Phone size={20} />
                  Call for Quote
                </a>
              </div>
              <p className="text-[10px] text-center text-slate-400 font-medium">Click above to connect with our Jaipur showroom experts directly.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
