import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import { CartProvider } from './context/CartContext';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AdminPage from './components/AdminPage';
import Header from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Cookie from './components/Cookie.jsx';
import Gallery from './components/Gallery';
import AboutSection from './components/AboutSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Reviews from "./components/Reviews";
import Footer from './components/Footer.jsx';

function MainSite() {
  const [showCheckout, setShowCheckout] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <CartProvider>
      <div className="bh-page">

        <Header onNavClick={scrollToSection} />

        <main>
          <Hero onCtaClick={scrollToSection} />
          <Cookie />
          <Gallery />
          {/* <AboutSection />
          <ContactSection /> */}
          <Reviews />
        </main>

        <Footer onContactClick={scrollToSection} />

        {/* Cart drawer — sits on top of everything */}
        <CartDrawer onCheckout={() => setShowCheckout(true)} />

        {/* Checkout modal — opens after "Proceed to Order" */}
        {showCheckout && (
          <CheckoutModal onClose={() => setShowCheckout(false)} />
        )}

      </div>
    </CartProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainSite />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;