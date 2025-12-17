
export const SALON_DATA = {
  name: "Chez Renaud",
  location: "Abidjan, Côte d'Ivoire",
  address: "Rue des Jardins, Cocody Vallon, Abidjan",
  phone: "+225 07 00 00 00 00",
  whatsapp: "+2250700000000",
  email: "contact@chezrenaud.ci",
  hours: {
    mon_fri: "09h00 - 20h00",
    sat: "08h30 - 21h00",
    sun: "10h00 - 18h00"
  },
  socials: {
    instagram: "https://instagram.com/chezrenaud",
    facebook: "https://facebook.com/chezrenaud"
  }
};

export const SERVICES = [
  { id: 1, category: "Homme", name: "Coupe Classique", price: "5.000 FCFA", desc: "Coupe aux ciseaux ou tondeuse, finition soignée." },
  { id: 2, category: "Homme", name: "Taille de Barbe", price: "3.000 FCFA", desc: "Soin et contour de barbe précis." },
  { id: 3, category: "Femme", name: "Coupe & Brushing", price: "15.000 FCFA", desc: "Shampoing, coupe personnalisée et coiffage." },
  { id: 4, category: "Femme", name: "Coloration", price: "25.000 FCFA", desc: "Coloration complète ou racines, produits premium." },
  { id: 5, category: "Soin", name: "Soin Capillaire Profond", price: "12.000 FCFA", desc: "Hydratation et nutrition intense du cheveu." },
  { id: 6, category: "Spécial", name: "Coiffure Mariage", price: "Sur Devis", desc: "Forfait complet pour votre plus beau jour." }
];

export const REVIEWS = [
  { id: 1, author: "Moussa K.", text: "Le meilleur coiffeur d'Abidjan ! Ambiance au top et service impeccable.", rating: 5 },
  { id: 2, author: "Sarah B.", text: "Une équipe très professionnelle qui comprend exactement ce qu'on veut.", rating: 5 },
  { id: 3, author: "Jean-Marc T.", text: "Propreté et ponctualité. Renaud est un véritable expert.", rating: 4 }
];
