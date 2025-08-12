import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Calculator, 
  FileText, 
  Shield, 
  ArrowRight, 
  CheckCircle, 
  Mail, 
  Phone, 
  MapPin,
  Menu,
  X
} from 'lucide-react';
import { supabase, PricingPlan } from '../lib/supabase';

export default function LandingPage() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [pricingPlans, setPricingPlans] = React.useState<PricingPlan[]>([]);

  React.useEffect(() => {
    fetchPricingPlans();
  }, []);

  const fetchPricingPlans = async () => {
    try {
      const { data, error } = await supabase
        .from('pricing_plans')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) throw error;
      setPricingPlans(data || []);
    } catch (error) {
      console.error('Error fetching pricing plans:', error);
    }
  };

  const services = [
    {
      icon: <Search className="w-8 h-8 text-teal-600" />,
      title: "SH Classification",
      description: "Classification automatique des marchandises selon le système harmonisé"
    },
    {
      icon: <Calculator className="w-8 h-8 text-teal-600" />,
      title: "Calcul Droit",
      description: "Calcul précis des droits de douane et taxes applicables"
    },
    {
      icon: <FileText className="w-8 h-8 text-teal-600" />,
      title: "Recherche Tarif",
      description: "Recherche rapide dans le tarif douanier algérien"
    },
    {
      icon: <Shield className="w-8 h-8 text-teal-600" />,
      title: "Réglementation",
      description: "Consultation des règlements et procédures douanières"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-slate-800">tarifdz.ia</h1>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#services" className="text-gray-700 hover:text-teal-600 transition-colors">Services</a>
              <a href="#pricing" className="text-gray-700 hover:text-teal-600 transition-colors">Tarifs</a>
              <a href="#contact" className="text-gray-700 hover:text-teal-600 transition-colors">Contact</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={() => navigate('/login')}
                className="text-gray-700 hover:text-teal-600 transition-colors"
              >
                Se connecter
              </button>
              <button 
                onClick={() => navigate('/signup')}
                className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
              >
                S'inscrire
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-teal-600"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#services" className="block px-3 py-2 text-gray-700 hover:text-teal-600">Services</a>
              <a href="#pricing" className="block px-3 py-2 text-gray-700 hover:text-teal-600">Tarifs</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-teal-600">Contact</a>
              <button 
                onClick={() => navigate('/login')}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-teal-600"
              >
                Se connecter
              </button>
              <button 
                onClick={() => navigate('/signup')}
                className="block w-full text-left px-3 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 mx-3"
              >
                S'inscrire
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-slate-800 mb-6">
              tarifdz.ia
            </h1>
            <h2 className="text-xl sm:text-2xl text-gray-600 mb-8">
              Votre assistant douanier intelligent
            </h2>
            <p className="text-lg text-gray-600 mb-10 max-w-3xl mx-auto">
              Simplifiez vos opérations douanières avec notre plateforme intelligente. 
              Classification SH, calcul des droits, et consultation réglementaire en quelques clics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/signup')}
                className="bg-teal-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-teal-700 transition-colors flex items-center justify-center"
              >
                Commencer Maintenant
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
              <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors">
                En savoir plus
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Nos Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Des outils puissants pour optimiser vos opérations douanières et logistiques
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-teal-50 rounded-lg mb-4 mx-auto">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2 text-center">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Nos Tarifs</h2>
            <p className="text-lg text-gray-600">Choisissez le plan qui correspond à vos besoins</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index}
                className={`bg-white rounded-xl shadow-lg p-8 relative ${
                  plan.popular ? 'border-2 border-teal-500' : 'border border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-teal-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Populaire
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">{plan.name}</h3>
                  <p className="text-3xl font-bold text-teal-600">{plan.price}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-teal-500 mr-3" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => navigate('/signup')}
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                    plan.popular 
                      ? 'bg-teal-600 text-white hover:bg-teal-700' 
                      : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {plan.name === 'Enterprise' ? 'Nous contacter' : 'Commencer'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Prêt à optimiser vos opérations douanières ?
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Rejoignez les professionnels de la logistique qui font confiance à tarifdz.ia
          </p>
          <button 
            onClick={() => navigate('/signup')}
            className="bg-white text-teal-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            S'inscrire Gratuitement
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Contactez-nous</h2>
            <p className="text-lg text-gray-600">Une question ? Notre équipe est là pour vous aider</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Prénom"
                    className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="Nom"
                    className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-colors"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-colors"
                />
                <textarea
                  placeholder="Message"
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-colors"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors"
                >
                  Envoyer le message
                </button>
              </form>
            </div>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-teal-50 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 mb-1">Email</h4>
                  <p className="text-gray-600">contact@tarifdz.ia</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-teal-50 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 mb-1">Téléphone</h4>
                  <p className="text-gray-600">+213 XX XX XX XX XX</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-teal-50 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 mb-1">Adresse</h4>
                  <p className="text-gray-600">Alger, Algérie</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-2">tarifdz.ia</h3>
            <p className="text-gray-400 mb-4">Votre assistant douanier intelligent</p>
            <p className="text-gray-500 text-sm">© 2025 tarifdz.ia. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}