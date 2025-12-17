
import React, { useEffect } from 'react';
import { SALON_DATA, REVIEWS, SERVICES } from '../constants';
import { Page } from '../types';

interface HomeProps {
  setCurrentPage: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ setCurrentPage }) => {
  // Simple intersection observer effect for manual triggers
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    reveals.forEach(r => observer.observe(r));
    return () => reveals.forEach(r => observer.unobserve(r));
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Barber Shop" 
            className="w-full h-full object-cover filter brightness-50 animate-hero-zoom"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-amber-500 text-sm md:text-base font-bold tracking-[0.5em] uppercase mb-6">Cocody, Abidjan</h2>
            <h1 className="text-6xl md:text-9xl font-bold leading-none mb-8 tracking-tight">CHEZ RENAUD</h1>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-10"></div>
            <p className="text-xl md:text-2xl text-neutral-100 mb-12 max-w-2xl mx-auto font-light leading-relaxed italic">
              "L'élégance n'est pas une question de luxe, c'est une question de détail."
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={() => setCurrentPage('booking')}
                className="group relative w-full sm:w-auto px-10 py-5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-sm transition-all overflow-hidden shadow-2xl"
              >
                <span className="relative z-10">RÉSERVER MON EXPÉRIENCE</span>
                <div className="absolute inset-0 bg-white/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
              <a 
                href={`tel:${SALON_DATA.phone}`}
                className="w-full sm:w-auto px-10 py-5 bg-transparent hover:bg-white hover:text-black border border-white/50 hover:border-white font-bold rounded-sm transition-all text-sm tracking-widest"
              >
                NOUS APPELER
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <i className="fa-solid fa-chevron-down text-2xl"></i>
        </div>
      </section>

      {/* Intro Experience - Elaborate "Pause" Section */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="w-full lg:w-1/2 relative reveal translate-y-20 transition-all duration-1000">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1593702295094-07464259b38c?auto=format&fit=crop&q=80&w=800" 
                  alt="Styling" 
                  className="rounded shadow-2xl transform hover:scale-105 transition-transform duration-500 mt-12"
                />
                <img 
                  src="https://images.unsplash.com/photo-1621605815841-aa88c8210ad1?auto=format&fit=crop&q=80&w=800" 
                  alt="Barber Tools" 
                  className="rounded shadow-2xl transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl -z-10"></div>
            </div>
            <div className="w-full lg:w-1/2 space-y-10 reveal translate-y-10 transition-all duration-1000 delay-300">
              <div className="space-y-4">
                <span className="text-amber-600 font-bold tracking-[0.3em] uppercase text-sm italic">L'Expérience Renaud</span>
                <h2 className="text-4xl md:text-6xl font-bold leading-tight text-neutral-900 italic">Prenez le temps d'une pause d'exception.</h2>
              </div>
              <p className="text-neutral-600 text-lg md:text-xl font-light leading-relaxed border-l-4 border-amber-500 pl-8">
                Au cœur de Cocody, nous avons conçu un espace où le temps s'arrête. Entre les mains de nos experts, chaque geste est un rituel, chaque coupe est une signature. Venez pour le style, restez pour l'atmosphère.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-6">
                <div>
                  <h4 className="font-bold text-3xl text-amber-600 mb-1">15+</h4>
                  <p className="text-xs uppercase tracking-widest text-neutral-400 font-bold">Années d'Expertise</p>
                </div>
                <div>
                  <h4 className="font-bold text-3xl text-amber-600 mb-1">20k+</h4>
                  <p className="text-xs uppercase tracking-widest text-neutral-400 font-bold">Clients Satisfaits</p>
                </div>
              </div>
              <button 
                onClick={() => setCurrentPage('about')}
                className="inline-flex items-center gap-4 text-neutral-900 font-bold tracking-widest text-sm hover:text-amber-600 transition-colors group"
              >
                DÉCOUVRIR NOTRE PHILOSOPHIE 
                <i className="fa-solid fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services Preview */}
      <section className="py-32 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24 reveal">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Maîtrise & Savoir-faire</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
            <p className="text-neutral-500 max-w-2xl mx-auto font-light">Des prestations sur-mesure pour sublimer votre identité.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                id: 1, 
                title: "L'Homme Moderne", 
                price: "Dès 5.000 FCFA", 
                img: "https://images.unsplash.com/photo-1593702295094-07464259b38c?auto=format&fit=crop&q=80&w=800",
                desc: "Coupes précises, dégradés impeccables et soin de la barbe."
              },
              { 
                id: 3, 
                title: "Éclat Féminin", 
                price: "Dès 15.000 FCFA", 
                img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
                desc: "Brushing, colorations vibrantes et soins capillaires profonds."
              },
              { 
                id: 5, 
                title: "Soins Signatures", 
                price: "Dès 12.000 FCFA", 
                img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
                desc: "Des rituels de soins pour redonner vie et brillance à vos cheveux."
              }
            ].map((item, idx) => (
              <div 
                key={item.id} 
                className={`group bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 reveal translate-y-10`}
                style={{ transitionDelay: `${idx * 0.2}s` }}
              >
                <div className="h-80 overflow-hidden relative">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all"></div>
                </div>
                <div className="p-10">
                  <span className="text-amber-600 font-bold text-xs uppercase tracking-widest mb-2 block">{item.price}</span>
                  <h3 className="text-3xl font-bold mb-4">{item.title}</h3>
                  <p className="text-neutral-500 font-light mb-8 leading-relaxed">{item.desc}</p>
                  <button 
                    onClick={() => setCurrentPage('services')}
                    className="text-xs font-bold border-b-2 border-neutral-900 pb-1 hover:border-amber-500 hover:text-amber-600 transition-all uppercase tracking-widest"
                  >
                    Détails des tarifs
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote / Mid-section Break */}
      <section className="relative py-48 text-white text-center parallax-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512690199101-8d766a4590b5?auto=format&fit=crop&q=80&w=2000')" }}>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 reveal">
          <i className="fa-solid fa-quote-left text-5xl text-amber-500 mb-8 opacity-50"></i>
          <h2 className="text-4xl md:text-6xl font-bold italic leading-tight mb-12">
            "Nous ne coupons pas seulement des cheveux, nous sculptons des personnalités."
          </h2>
          <span className="text-amber-500 font-bold uppercase tracking-[0.4em] text-sm">- Renaud Koffi</span>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <div className="reveal translate-x-[-20px] transition-all">
                <h2 className="text-5xl md:text-7xl font-bold mb-8 italic">Ils nous font confiance.</h2>
                <p className="text-neutral-500 text-lg font-light leading-relaxed mb-10">
                  La fidélité de nos clients est notre plus belle récompense. Découvrez leurs expériences au sein de notre établissement.
                </p>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold">4.9</div>
                  <div>
                    <div className="flex text-amber-500 text-sm">
                      <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                    </div>
                    <p className="text-xs text-neutral-400 font-bold uppercase tracking-widest mt-1">Sur 500+ avis Google</p>
                  </div>
                </div>
             </div>
             <div className="space-y-6">
                {REVIEWS.map((review, idx) => (
                  <div 
                    key={review.id} 
                    className="bg-neutral-50 p-10 rounded shadow-sm border-l-8 border-amber-600 reveal translate-x-10"
                    style={{ transitionDelay: `${idx * 0.15}s` }}
                  >
                    <p className="text-xl text-neutral-800 italic mb-6">"{review.text}"</p>
                    <div className="font-bold text-neutral-900 tracking-wider text-sm uppercase">{review.author}</div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Instagram / Lifestyle Grid */}
      <section className="py-24 bg-neutral-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-16 flex justify-between items-end">
           <div className="reveal">
              <h2 className="text-white text-4xl font-bold italic">Galerie Lifestyle</h2>
              <p className="text-neutral-500 mt-2">Suivez l'actualité du salon sur les réseaux.</p>
           </div>
           <button onClick={() => setCurrentPage('gallery')} className="hidden sm:block px-8 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-amber-600 hover:text-white transition-all">
             Toute la Galerie
           </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="aspect-square overflow-hidden group reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <img 
                src={`https://images.unsplash.com/photo-${1500000000000 + i * 1234567}?auto=format&fit=crop&q=80&w=800`} 
                alt="Salon Work" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://picsum.photos/800?random=${i + 50}`;
                }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Maps placeholder with CTA */}
      <section className="relative h-[600px] bg-neutral-100 reveal">
        <iframe 
          title="Google Maps"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.484918206197!2d-3.996162385235!3d5.341852496122675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1ebb7369324e9%3A0xc47e383188d8b1e4!2sCocody%2C%20Abidjan!5e0!3m2!1sfr!2sci!4v1655210000000!5m2!1sfr!2sci" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.8)' }} 
          allowFullScreen={true} 
          loading="lazy"
        ></iframe>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md px-4">
           <div className="bg-white p-12 shadow-2xl text-center reveal scale-95 transition-all">
              <i className="fa-solid fa-location-dot text-5xl text-amber-600 mb-6"></i>
              <h4 className="font-bold text-3xl mb-4 italic">À bientôt ?</h4>
              <p className="text-neutral-500 mb-8 font-light">{SALON_DATA.address}</p>
              <button 
                onClick={() => setCurrentPage('contact')}
                className="w-full py-4 bg-black text-white font-bold uppercase tracking-[0.2em] text-xs hover:bg-amber-600 transition-all"
              >
                Comment venir ?
              </button>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
