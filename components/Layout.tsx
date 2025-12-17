
import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { SALON_DATA } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, setCurrentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; value: Page }[] = [
    { label: 'Accueil', value: 'home' },
    { label: 'Services', value: 'services' },
    { label: 'Rendez-vous', value: 'booking' },
    { label: 'Galerie', value: 'gallery' },
    { label: 'À Propos', value: 'about' },
    { label: 'Contact', value: 'contact' },
  ];

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div 
            className="cursor-pointer flex items-center gap-2" 
            onClick={() => handleNavClick('home')}
          >
            <span className={`text-2xl font-bold uppercase tracking-widest ${isScrolled ? 'text-black' : 'text-white'}`}>
              Chez Renaud
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-amber-600 ${
                  currentPage === item.value 
                  ? 'text-amber-600' 
                  : isScrolled ? 'text-neutral-700' : 'text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a 
              href={`tel:${SALON_DATA.phone}`} 
              className={`px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all ${
                isScrolled ? 'bg-black text-white' : 'bg-white text-black'
              }`}
            >
              <i className="fa-solid fa-phone"></i> Appeler
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className={`md:hidden text-2xl ${isScrolled ? 'text-black' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
          </button>
        </div>

        {/* Mobile Nav Menu */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 transform ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0 pointer-events-none'}`}>
          <div className="flex flex-col p-6 gap-4">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`text-left text-lg font-medium py-2 border-b border-neutral-100 ${currentPage === item.value ? 'text-amber-600' : 'text-neutral-800'}`}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-4 flex gap-4">
              <a href={`tel:${SALON_DATA.phone}`} className="flex-1 bg-black text-white text-center py-3 rounded-lg font-bold">
                Appeler
              </a>
              <a href={`https://wa.me/${SALON_DATA.whatsapp}`} className="flex-1 bg-green-500 text-white text-center py-3 rounded-lg font-bold">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold uppercase tracking-widest text-amber-500">Chez Renaud</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Votre destination beauté et bien-être à Abidjan. Excellence, tradition et modernité pour une allure impeccable.
            </p>
            <div className="flex gap-4 pt-2">
              <a href={SALON_DATA.socials.instagram} className="hover:text-amber-500 transition-colors"><i className="fa-brands fa-instagram text-xl"></i></a>
              <a href={SALON_DATA.socials.facebook} className="hover:text-amber-500 transition-colors"><i className="fa-brands fa-facebook text-xl"></i></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Liens Rapides</h4>
            <ul className="space-y-3 text-neutral-400 text-sm">
              <li><button onClick={() => handleNavClick('home')} className="hover:text-white transition-colors">Accueil</button></li>
              <li><button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors">Nos Tarifs</button></li>
              <li><button onClick={() => handleNavClick('booking')} className="hover:text-white transition-colors">Prendre RDV</button></li>
              <li><button onClick={() => handleNavClick('about')} className="hover:text-white transition-colors">Notre Histoire</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Horaires</h4>
            <ul className="space-y-3 text-neutral-400 text-sm">
              <li className="flex justify-between"><span>Lundi - Vendredi</span> <span>{SALON_DATA.hours.mon_fri}</span></li>
              <li className="flex justify-between"><span>Samedi</span> <span>{SALON_DATA.hours.sat}</span></li>
              <li className="flex justify-between"><span>Dimanche</span> <span>{SALON_DATA.hours.sun}</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-neutral-400 text-sm">
              <li className="flex gap-3">
                <i className="fa-solid fa-location-dot text-amber-500 mt-1"></i>
                <span>{SALON_DATA.address}</span>
              </li>
              <li className="flex gap-3">
                <i className="fa-solid fa-phone text-amber-500 mt-1"></i>
                <a href={`tel:${SALON_DATA.phone}`} className="hover:text-white">{SALON_DATA.phone}</a>
              </li>
              <li className="flex gap-3">
                <i className="fa-solid fa-envelope text-amber-500 mt-1"></i>
                <a href={`mailto:${SALON_DATA.email}`} className="hover:text-white">{SALON_DATA.email}</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-neutral-800 text-center text-neutral-500 text-xs">
          &copy; {new Date().getFullYear()} Chez Renaud Abidjan. Tous droits réservés. Design Professionnel.
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a 
        href={`https://wa.me/${SALON_DATA.whatsapp}?text=Bonjour%20Chez%20Renaud,%20je%20souhaite%20prendre%20rendez-vous.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-2xl hover:scale-110 transition-transform animate-bounce"
        aria-label="Contact WhatsApp"
      >
        <i className="fa-brands fa-whatsapp"></i>
      </a>
    </div>
  );
};

export default Layout;
