
import React from 'react';
import { SERVICES } from '../constants';
import { Page } from '../types';

interface ServicesProps {
  setCurrentPage: (page: Page) => void;
}

const Services: React.FC<ServicesProps> = ({ setCurrentPage }) => {
  const categories = [
    { name: "Homme", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1200" },
    { name: "Femme", img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1200" },
    { name: "Soin", img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200" },
    { name: "Spécial", img: "https://images.unsplash.com/photo-1521449634542-c703a9074b74?auto=format&fit=crop&q=80&w=1200" }
  ];

  return (
    <div className="pt-32 pb-24 bg-neutral-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-24 animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 italic">Nos Tarifs</h1>
          <div className="w-24 h-1 bg-amber-600 mx-auto mb-8"></div>
          <p className="text-neutral-500 max-w-xl mx-auto font-light text-lg">
            Une tarification transparente pour des prestations d'exception. Excellence et produits premium garantis.
          </p>
        </div>

        {categories.map((cat, idx) => (
          <div key={cat.name} className={`mb-32 reveal translate-y-10 transition-all duration-1000`} style={{ transitionDelay: `${idx * 0.1}s` }}>
            <div className="relative h-64 md:h-80 mb-12 overflow-hidden rounded-xl shadow-2xl group">
               <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
               <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <h2 className="text-white text-5xl md:text-7xl font-bold italic tracking-wider">{cat.name}</h2>
               </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
              {SERVICES.filter(s => s.category === cat.name).map((service) => (
                <div key={service.id} className="group bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-all flex justify-between items-center gap-6 border border-transparent hover:border-amber-100">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2 text-neutral-900 italic">{service.name}</h3>
                    <p className="text-neutral-500 text-sm font-light leading-relaxed">{service.desc}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-amber-600 font-bold text-xl mb-4 whitespace-nowrap">{service.price}</div>
                    <button 
                      onClick={() => setCurrentPage('booking')}
                      className="text-[11px] uppercase font-bold bg-neutral-900 text-white px-6 py-2 rounded-full hover:bg-amber-600 transition-all shadow-md group-hover:scale-105"
                    >
                      Réserver
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-32 p-16 bg-neutral-900 text-white rounded-3xl text-center relative overflow-hidden reveal">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 italic">Un souhait particulier ?</h2>
            <p className="text-neutral-400 mb-12 max-w-xl mx-auto font-light text-lg">
              Nos experts sont disponibles pour discuter de vos projets capillaires les plus ambitieux. Forfaits mariages, changements radicaux ou événements.
            </p>
            <button 
              onClick={() => setCurrentPage('contact')}
              className="bg-amber-600 text-white px-12 py-5 font-bold uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-all shadow-2xl"
            >
              Contactez-nous pour un Devis
            </button>
          </div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full -translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Services;
