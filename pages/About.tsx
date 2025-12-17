
import React from 'react';
import { SALON_DATA } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Story Section */}
        <div className="flex flex-col lg:flex-row gap-20 items-center mb-40">
          <div className="w-full lg:w-1/2 space-y-8 reveal translate-x-[-20px] transition-all duration-1000">
            <div className="space-y-4">
              <h2 className="text-amber-600 font-bold uppercase tracking-[0.4em] text-xs italic">Notre Histoire</h2>
              <h1 className="text-6xl md:text-8xl font-bold leading-tight italic">L'Artiste derrière le fauteuil.</h1>
            </div>
            <div className="space-y-6">
              <p className="text-neutral-600 text-xl leading-relaxed font-light first-letter:text-5xl first-letter:font-bold first-letter:text-amber-600 first-letter:mr-3 first-letter:float-left">
                Tout a commencé par une vision : redéfinir la coiffure à Abidjan. Renaud Koffi, après avoir parcouru les plus grands salons d'Europe et d'Afrique, a souhaité poser ses valises à Cocody pour créer un sanctuaire dédié à la beauté.
              </p>
              <p className="text-neutral-600 text-lg leading-relaxed font-light">
                Chez Renaud n'est pas qu'un salon, c'est un engagement envers l'excellence. Nous croyons que chaque personne mérite un moment de pause absolu, où le service dépasse la simple coupe pour devenir une véritable expérience sensorielle.
              </p>
            </div>
            <div className="pt-8">
               <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=400" alt="Renaud Signature" className="w-32 opacity-30 grayscale" />
               <p className="mt-4 font-bold text-neutral-400 italic">Renaud Koffi, Fondateur</p>
            </div>
          </div>
          <div className="w-full lg:w-1/2 relative reveal translate-x-[20px] transition-all duration-1000">
             <div className="absolute -top-10 -left-10 w-full h-full border border-neutral-100 z-0"></div>
             <div className="relative z-10 grid grid-cols-2 gap-4">
               <img 
                 src="https://images.unsplash.com/photo-1512690199101-8d766a4590b5?auto=format&fit=crop&q=80&w=800" 
                 alt="The Salon" 
                 className="w-full rounded-sm shadow-2xl hover:scale-[1.02] transition-transform duration-500"
               />
               <img 
                 src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800" 
                 alt="The Craft" 
                 className="w-full rounded-sm shadow-2xl hover:scale-[1.02] transition-transform duration-500 mt-20"
               />
             </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-40">
           <div className="text-center mb-20 reveal">
             <h2 className="text-4xl md:text-6xl font-bold italic mb-6">Nos Engagements</h2>
             <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { title: "L'Excellence", icon: "fa-crown", img: "https://images.unsplash.com/photo-1621605815841-aa88c8210ad1?auto=format&fit=crop&q=80&w=400" },
              { title: "L'Innovation", icon: "fa-bolt", img: "https://images.unsplash.com/photo-1593702295094-07464259b38c?auto=format&fit=crop&q=80&w=400" },
              { title: "La Passion", icon: "fa-heart", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=400" }
            ].map((val, idx) => (
              <div key={val.title} className="group reveal translate-y-10 transition-all duration-700" style={{ transitionDelay: `${idx * 0.2}s` }}>
                <div className="h-64 mb-8 overflow-hidden rounded shadow-lg relative">
                  <img src={val.img} alt={val.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-4xl">
                     <i className={`fa-solid ${val.icon}`}></i>
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-4 italic text-center">{val.title}</h3>
                <p className="text-neutral-500 font-light text-center leading-relaxed">
                  Chaque détail est pensé pour élever votre expérience au-delà de vos attentes les plus exigeantes.
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Split */}
        <div className="bg-neutral-900 rounded-[3rem] p-12 md:p-24 text-white flex flex-col lg:flex-row gap-20 items-center reveal translate-y-10 transition-all duration-1000">
          <div className="w-full lg:w-1/2">
             <div className="relative group">
                <img src="https://images.unsplash.com/photo-1593702295094-07464259b38c?auto=format&fit=crop&q=80&w=800" alt="The Experience" className="w-full aspect-[4/5] object-cover rounded-2xl shadow-2xl transition-transform duration-700 group-hover:rotate-1" />
                <div className="absolute -top-6 -right-6 w-32 h-32 border-r-8 border-t-8 border-amber-500"></div>
             </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-8">
             <h2 className="text-4xl md:text-7xl font-bold italic leading-tight">Plus qu'une coupe, un rituel.</h2>
             <p className="text-neutral-400 font-light text-xl leading-relaxed">
               Nous utilisons exclusivement des produits de renommée mondiale. De la consultation initiale au coiffage final, nous prenons le temps de comprendre vos besoins et votre style de vie pour un résultat qui vous ressemble vraiment.
             </p>
             <div className="grid grid-cols-2 gap-8 py-6 border-t border-neutral-800">
                <div>
                   <h4 className="font-bold text-amber-500 mb-2 uppercase tracking-widest text-xs">Produits</h4>
                   <p className="text-neutral-300">Marques Premium Internationales</p>
                </div>
                <div>
                   <h4 className="font-bold text-amber-500 mb-2 uppercase tracking-widest text-xs">Ambiance</h4>
                   <p className="text-neutral-300">Lounge & Détente Exclusive</p>
                </div>
             </div>
             <a href="tel:+2250700000000" className="inline-block px-10 py-5 bg-white text-black font-bold uppercase tracking-[0.2em] text-xs hover:bg-amber-600 hover:text-white transition-all">
                Prendre rendez-vous
             </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
