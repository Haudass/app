import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Phone, Mail, MessageCircle, Fish, Anchor, Ship, MapPin } from 'lucide-react';
import { businessInfo, fishProducts, meatProducts } from '../data/mock';
import { useToast } from '../hooks/use-toast';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await axios.post(`${API}/contact`, formData);
      toast({
        title: "Succès!",
        description: response.data.message,
      });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast({
        title: "Erreur",
        description: error.response?.data?.detail || "Une erreur s'est produite. Veuillez réessayer.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${businessInfo.whatsapp}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Anchor className="h-8 w-8 text-sky-600" />
            <div>
              <h1 className="text-2xl font-bold text-slate-800">{businessInfo.name}</h1>
              <p className="text-sm text-slate-600">{businessInfo.subtitle}</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#accueil" className="text-slate-700 hover:text-sky-600 transition-colors">Accueil</a>
            <a href="#produits" className="text-slate-700 hover:text-sky-600 transition-colors">Produits</a>
            <a href="#contact" className="text-slate-700 hover:text-sky-600 transition-colors">Contact</a>
          </nav>
          <Button onClick={handleWhatsApp} className="bg-green-500 hover:bg-green-600 transition-all duration-300">
            <MessageCircle className="h-4 w-4 mr-2" />
            WhatsApp
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="accueil" className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1674066616794-60459a88bbb2" 
            alt="Poissons frais"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sky-900/80 to-sky-700/60"></div>
        </div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <div className="flex items-center space-x-3 mb-4">
              <Ship className="h-12 w-12" />
              <div>
                <h1 className="text-5xl font-bold mb-2">{businessInfo.name}</h1>
                <p className="text-2xl font-light">{businessInfo.subtitle}</p>
              </div>
            </div>
            <p className="text-xl mb-6">{businessInfo.description}</p>
            <div className="flex space-x-4">
              <Button size="lg" className="bg-white text-sky-700 hover:bg-sky-50 transition-all duration-300 transform hover:scale-105">
                <a href="#produits">Découvrir nos produits</a>
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-sky-700 transition-all duration-300" onClick={handleWhatsApp}>
                <MessageCircle className="mr-2 h-5 w-5" />
                Nous contacter
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Fish className="h-16 w-16 text-sky-600 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-slate-800 mb-6">La fraîcheur de la mer à votre porte</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Bienvenue à La Cabane du pêcheur, votre destination de confiance pour les produits de la mer les plus frais 
              et les viandes de qualité supérieure. Située au Port d'Asse en Côte d'Ivoire, notre poissonnerie et boucherie 
              propose une vente en gros et au détail pour répondre à tous vos besoins culinaires. Nous nous engageons à vous 
              offrir des produits frais, de qualité et au meilleur prix.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="produits" className="py-20 bg-gradient-to-b from-sky-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">Nos Produits</h2>
          
          {/* Fish Products */}
          <div className="mb-16">
            <div className="flex items-center justify-center mb-8">
              <Fish className="h-8 w-8 text-sky-600 mr-3" />
              <h3 className="text-3xl font-bold text-slate-800">Poissons et Fruits de Mer</h3>
            </div>
            <div className="relative mb-8 rounded-2xl overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1609815619464-de58c9ae49a8" 
                alt="Poissons frais"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {fishProducts.map(product => (
                <Card key={product.id} className="hover:shadow-lg transition-all duration-300 border-sky-200 hover:border-sky-400 transform hover:-translate-y-1">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-slate-800">{product.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sky-600 font-semibold">{product.price}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Meat Products */}
          <div>
            <div className="flex items-center justify-center mb-8">
              <div className="h-8 w-8 text-red-600 mr-3 font-bold text-2xl">🥩</div>
              <h3 className="text-3xl font-bold text-slate-800">Viandes</h3>
            </div>
            <div className="relative mb-8 rounded-2xl overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1750595111734-1bf25aefb13f" 
                alt="Viandes fraîches"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {meatProducts.map(product => (
                <Card key={product.id} className="hover:shadow-lg transition-all duration-300 border-red-200 hover:border-red-400 transform hover:-translate-y-1">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-slate-800">{product.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-red-600 font-semibold">{product.price}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <p className="text-xl text-slate-600 italic">Et bien d'autres...</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">Contactez-nous</h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Nos Coordonnées</h3>
              <div className="space-y-4">
                <Card className="border-sky-200 hover:border-sky-400 transition-colors">
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-sky-600" />
                      <div>
                        <p className="font-semibold text-slate-700">Téléphone</p>
                        <p className="text-slate-600">{businessInfo.phone}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-sky-200 hover:border-sky-400 transition-colors">
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-sky-600" />
                      <div>
                        <p className="font-semibold text-slate-700">Cellulaire</p>
                        <p className="text-slate-600">{businessInfo.mobile}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-green-200 hover:border-green-400 transition-colors cursor-pointer" onClick={handleWhatsApp}>
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-3">
                      <MessageCircle className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-semibold text-slate-700">WhatsApp</p>
                        <p className="text-slate-600">{businessInfo.mobile}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-sky-200 hover:border-sky-400 transition-colors">
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-sky-600" />
                      <div>
                        <p className="font-semibold text-slate-700">TikTok</p>
                        <p className="text-slate-600">{businessInfo.tiktok}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Envoyez-nous un message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Votre nom"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="border-sky-200 focus:border-sky-400 transition-colors"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Votre email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="border-sky-200 focus:border-sky-400 transition-colors"
                  />
                </div>
                <div>
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="Votre téléphone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="border-sky-200 focus:border-sky-400 transition-colors"
                  />
                </div>
                <div>
                  <Textarea
                    name="message"
                    placeholder="Votre message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="border-sky-200 focus:border-sky-400 transition-colors"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-sky-600 hover:bg-sky-700 transition-all duration-300 transform hover:scale-105"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Anchor className="h-8 w-8" />
                <div>
                  <h3 className="text-xl font-bold">{businessInfo.name}</h3>
                  <p className="text-sm text-slate-300">{businessInfo.subtitle}</p>
                </div>
              </div>
              <p className="text-slate-300">{businessInfo.description}</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Nos Services</h4>
              <ul className="space-y-2 text-slate-300">
                <li>Poissons frais</li>
                <li>Fruits de mer</li>
                <li>Viandes de qualité</li>
                <li>Vente en gros</li>
                <li>Vente au détail</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-slate-300">
                <p>Tél: {businessInfo.phone}</p>
                <p>Cel: {businessInfo.mobile}</p>
                <p>WhatsApp: {businessInfo.mobile}</p>
                <p>{businessInfo.location}</p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2025 {businessInfo.name}. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;