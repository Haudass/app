// Mock data for La Cabane du pêcheur

export const businessInfo = {
  name: "La Cabane du pêcheur",
  subtitle: "LE PORT D'ASSE",
  description: "Poissonnerie & Boucherie - Vente en gros et au détail",
  location: "Côte d'Ivoire",
  phone: "+225 27 34 77 19 24",
  mobile: "+225 07 10 90 11 15",
  whatsapp: "2250710901115",
  tiktok: "@La maison bio"
};

export const fishProducts = [
  { id: 1, name: "Mulets", category: "poisson", price: "Sur demande", available: true },
  { id: 2, name: "Capitaine", category: "poisson", price: "Sur demande", available: true },
  { id: 3, name: "Thon blanc", category: "poisson", price: "Sur demande", available: true },
  { id: 4, name: "Thon frais", category: "poisson", price: "Sur demande", available: true },
  { id: 5, name: "Sépia", category: "poisson", price: "Sur demande", available: true },
  { id: 6, name: "Sardine bleu (Machère)", category: "poisson", price: "Sur demande", available: true },
  { id: 7, name: "Pageot", category: "poisson", price: "Sur demande", available: true },
  { id: 8, name: "Carpe blanche", category: "poisson", price: "Sur demande", available: true },
  { id: 9, name: "Maquereau (bonite)", category: "poisson", price: "Sur demande", available: true },
  { id: 10, name: "Espadon", category: "poisson", price: "Sur demande", available: true }
];

export const meatProducts = [
  { id: 11, name: "Côtelette", category: "viande", price: "Sur demande", available: true },
  { id: 12, name: "Palette de bœuf", category: "viande", price: "Sur demande", available: true },
  { id: 13, name: "Cuisse de poulet", category: "viande", price: "Sur demande", available: true },
  { id: 14, name: "Rognon", category: "viande", price: "Sur demande", available: true },
  { id: 15, name: "Poulet entier", category: "viande", price: "Sur demande", available: true }
];

// Mock function to handle contact form submission
export const submitContactForm = (formData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock form submission:', formData);
      resolve({ success: true, message: 'Message envoyé avec succès!' });
    }, 1000);
  });
};