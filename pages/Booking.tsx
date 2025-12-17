
import React, { useState } from 'react';
import { SERVICES, SALON_DATA } from '../constants';

const Booking: React.FC = () => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleWhatsAppBooking = () => {
    const message = `Bonjour Chez Renaud ! Je souhaite prendre rendez-vous pour un(e) "${selectedService}" le ${date} à ${time}. Est-ce possible ?`;
    window.open(`https://wa.me/${SALON_DATA.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Prendre Rendez-vous</h1>
          <p className="text-neutral-500">Simple, rapide et efficace en 3 étapes.</p>
        </div>

        {/* Progress bar */}
        <div className="flex items-center justify-between mb-16 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-neutral-100 -translate-y-1/2 z-0"></div>
          {[1, 2, 3].map(s => (
            <div 
              key={s} 
              className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500 ${step >= s ? 'bg-amber-600 text-white scale-110 shadow-lg' : 'bg-neutral-100 text-neutral-400'}`}
            >
              {s}
            </div>
          ))}
        </div>

        {/* Step 1: Service */}
        {step === 1 && (
          <div className="animate-slide-up">
            <h2 className="text-2xl font-bold mb-8">1. Choisissez votre prestation</h2>
            <div className="grid grid-cols-1 gap-4">
              {SERVICES.map(service => (
                <button
                  key={service.id}
                  onClick={() => { setSelectedService(service.name); setStep(2); }}
                  className={`text-left p-6 border-2 rounded-xl transition-all ${selectedService === service.name ? 'border-amber-600 bg-amber-50 shadow-md' : 'border-neutral-100 hover:border-amber-200 bg-white'}`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg">{service.name}</span>
                    <span className="text-amber-600 font-bold">{service.price}</span>
                  </div>
                  <p className="text-sm text-neutral-500 mt-1">{service.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Date/Time */}
        {step === 2 && (
          <div className="animate-slide-up">
            <h2 className="text-2xl font-bold mb-8">2. Date et Heure souhaitées</h2>
            <div className="space-y-6 bg-neutral-50 p-8 rounded-2xl">
              <div>
                <label className="block text-sm font-bold text-neutral-700 mb-2 uppercase tracking-widest">Choisir une date</label>
                <input 
                  type="date" 
                  className="w-full p-4 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-neutral-700 mb-2 uppercase tracking-widest">Heure de passage</label>
                <input 
                  type="time" 
                  className="w-full p-4 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button onClick={() => setStep(1)} className="flex-1 py-4 border border-neutral-300 font-bold rounded-lg hover:bg-neutral-100 transition-colors">Retour</button>
                <button 
                  disabled={!date || !time}
                  onClick={() => setStep(3)} 
                  className="flex-[2] py-4 bg-black text-white font-bold rounded-lg hover:bg-neutral-800 transition-colors disabled:opacity-50"
                >
                  Continuer
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div className="animate-slide-up text-center space-y-8">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto">
              <i className="fa-solid fa-check"></i>
            </div>
            <h2 className="text-3xl font-bold">Presque terminé !</h2>
            <div className="bg-neutral-50 p-6 rounded-2xl text-left border border-neutral-100">
              <p className="text-neutral-500 text-sm uppercase font-bold tracking-widest mb-4">Récapitulatif</p>
              <div className="space-y-3">
                <div className="flex justify-between border-b border-neutral-200 pb-2">
                  <span className="text-neutral-600">Service</span>
                  <span className="font-bold">{selectedService}</span>
                </div>
                <div className="flex justify-between border-b border-neutral-200 pb-2">
                  <span className="text-neutral-600">Date</span>
                  <span className="font-bold">{new Date(date).toLocaleDateString('fr-FR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Heure</span>
                  <span className="font-bold">{time}</span>
                </div>
              </div>
            </div>
            
            <p className="text-neutral-600 leading-relaxed">
              Pour finaliser et confirmer votre rendez-vous, nous vous invitons à cliquer sur le bouton ci-dessous pour nous envoyer votre demande par WhatsApp. 
              <strong> Votre réservation ne sera confirmée qu'après notre réponse.</strong>
            </p>

            <div className="flex flex-col gap-4">
              <button 
                onClick={handleWhatsAppBooking}
                className="w-full py-5 bg-green-500 text-white font-bold rounded-xl text-lg flex items-center justify-center gap-3 hover:bg-green-600 transition-all shadow-lg"
              >
                <i className="fa-brands fa-whatsapp text-2xl"></i> CONFIRMER VIA WHATSAPP
              </button>
              <button onClick={() => setStep(2)} className="text-neutral-500 hover:text-black transition-colors font-medium">Modifier les informations</button>
            </div>
            
            <div className="flex items-center justify-center gap-2 text-neutral-400 text-sm pt-8">
               <i className="fa-solid fa-lock text-xs"></i>
               <span>Paiement sur place après la prestation</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
