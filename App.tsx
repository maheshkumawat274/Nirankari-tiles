
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WhatsAppButton from './components/WhatsAppButton';
import QuickViewModal from './components/QuickViewModal';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Locations from './pages/Locations';
import Contact from './pages/Contact';
import { AppProvider } from './store/context';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Header onCartOpen={() => setIsCartOpen(true)} />
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/locations" element={<Locations />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/checkout" element={<CheckoutMock />} />
            </Routes>
          </main>

          <Footer />
          
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
          <WhatsAppButton />
          <QuickViewModal />
        </div>
      </Router>
    </AppProvider>
  );
};

const CheckoutMock: React.FC = () => (
  <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center bg-slate-50">
    <div className="bg-white p-12 rounded-3xl shadow-xl max-w-lg">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </div>
      <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Order Simulation</h2>
      <p className="text-slate-500 mb-8">This would normally integrate with Razorpay for secure payments. For this demo, your interest has been recorded!</p>
      <Link to="/" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-amber-600 transition-all">Back to Home</Link>
    </div>
  </div>
);

export default App;
