
import React from 'react';

const Gallery: React.FC = () => {
  const images = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    url: `https://picsum.photos/1000?random=${i + 20}`,
    title: `Réalisation ${i + 1}`,
    category: i % 3 === 0 ? 'Coupe Homme' : i % 3 === 1 ? 'Coiffure Femme' : 'Barbe'
  }));

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Notre Galerie</h1>
          <p className="text-neutral-500 max-w-2xl mx-auto">Explorez nos dernières réalisations. Coupes, colorations, barbes et soins pour une allure toujours au sommet.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map(img => (
            <div key={img.id} className="group relative aspect-[4/5] overflow-hidden bg-neutral-100 rounded-sm">
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
                 <span className="text-xs uppercase tracking-[0.3em] font-bold text-amber-500 mb-2">{img.category}</span>
                 <h3 className="text-2xl font-bold">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center py-16 border-t border-neutral-100">
           <h4 className="text-xl font-bold mb-4 italic">Suivez-nous sur Instagram pour plus de photos</h4>
           <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-neutral-900 border-2 border-neutral-900 px-6 py-3 rounded-full font-bold hover:bg-neutral-900 hover:text-white transition-all">
             <i className="fa-brands fa-instagram"></i> @chezrenaud_abidjan
           </a>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
