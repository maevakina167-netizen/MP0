
import React from 'react';
import { SALON_DATA } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-neutral-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Contact & Localisation</h1>
          <p className="text-neutral-500">Nous sommes impatients de vous recevoir au salon.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info & Form */}
          <div className="space-y-8 order-2 lg:order-1">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <a href={`tel:${SALON_DATA.phone}`} className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex items-center gap-4 hover:border-amber-500 transition-all">
                   <div className="w-12 h-12 bg-neutral-50 rounded-full flex items-center justify-center text-amber-600"><i className="fa-solid fa-phone"></i></div>
                   <div><p className="text-xs text-neutral-400 uppercase font-bold tracking-widest">Téléphone</p><p className="font-bold">{SALON_DATA.phone}</p></div>
                </a>
                <a href={`https://wa.me/${SALON_DATA.whatsapp}`} className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex items-center gap-4 hover:border-green-500 transition-all">
                   <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-white"><i className="fa-brands fa-whatsapp text-2xl"></i></div>
                   <div><p className="text-xs text-neutral-400 uppercase font-bold tracking-widest">WhatsApp</p><p className="font-bold">Contact Rapide</p></div>
                </a>
             </div>

             <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100">
                <h3 className="text-2xl font-bold mb-6">Envoyez-nous un message</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="Votre Nom" className="w-full p-4 border border-neutral-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 transition-all" />
                    <input type="email" placeholder="Votre Email" className="w-full p-4 border border-neutral-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 transition-all" />
                  </div>
                  <input type="text" placeholder="Sujet" className="w-full p-4 border border-neutral-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 transition-all" />
                  <textarea rows={4} placeholder="Votre Message" className="w-full p-4 border border-neutral-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 transition-all"></textarea>
                  <button className="w-full py-4 bg-black text-white font-bold rounded-lg uppercase tracking-widest hover:bg-amber-600 transition-all">Envoyer le message</button>
                </form>
             </div>

             <div className="bg-amber-100/50 p-8 rounded-2xl">
                <h4 className="font-bold mb-4 flex items-center gap-2"><i className="fa-solid fa-clock"></i> Horaires d'Ouverture</h4>
                <div className="space-y-2 text-neutral-700">
                   <div className="flex justify-between"><span>Lundi - Vendredi</span><span className="font-bold">{SALON_DATA.hours.mon_fri}</span></div>
                   <div className="flex justify-between"><span>Samedi</span><span className="font-bold">{SALON_DATA.hours.sat}</span></div>
                   <div className="flex justify-between"><span>Dimanche</span><span className="font-bold">{SALON_DATA.hours.sun}</span></div>
                </div>
             </div>
          </div>

          {/* Maps & Address */}
          <div className="order-1 lg:order-2 space-y-8">
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100">
                <i className="fa-solid fa-location-dot text-4xl text-amber-600 mb-6"></i>
                <h3 className="text-2xl font-bold mb-2">Notre Adresse</h3>
                <p className="text-neutral-600 mb-6">{SALON_DATA.address}</p>
                <div className="w-full aspect-video bg-neutral-200 rounded-xl overflow-hidden relative border border-neutral-200">
                   {/* Realistic map placeholder using iframe or image */}
                   <iframe 
                    title="Google Maps"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.484918206197!2d-3.996162385235!3d5.341852496122675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1ebb7369324e9%3A0xc47e383188d8b1e4!2sCocody%2C%20Abidjan!5e0!3m2!1sfr!2sci!4v1655210000000!5m2!1sfr!2sci" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy"
                  ></iframe>
                </div>
                <div className="mt-8">
                   <h4 className="font-bold mb-4 italic">Se rendre au salon :</h4>
                   <p className="text-sm text-neutral-500 font-light">Le salon est situé à Cocody Vallon, juste après le supermarché Playce, sur la Rue des Jardins. Parking surveillé disponible.</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
