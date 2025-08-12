import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Home, 
  Search, 
  Calculator, 
  FileText, 
  Shield, 
  Settings, 
  BarChart3,
  Bell,
  User,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Users,
  Package,
  DollarSign,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { supabase, NewsArticle, UserSimulation } from '../lib/supabase';

export default function Dashboard() {
  const { user, profile, signOut, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = React.useState(false);
  const [newsItems, setNewsItems] = React.useState<NewsArticle[]>([]);
  const [userStats, setUserStats] = React.useState({
    classifications: 0,
    simulations: 0,
    searches: 0,
    savings: 0
  });
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      // Fetch published news articles
      const { data: news, error: newsError } = await supabase
        .from('news_articles')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })
        .limit(3);

      if (newsError) throw newsError;
      setNewsItems(news || []);

      // Fetch user statistics if authenticated
      if (user) {
        const { data: simulations, error: simulationsError } = await supabase
          .from('user_simulations')
          .select('*')
          .eq('user_id', user.id);

        if (simulationsError) throw simulationsError;

        // Calculate statistics from simulations
        const stats = {
          classifications: simulations?.filter(s => s.simulation_type === 'classification').length || 0,
          simulations: simulations?.length || 0,
          searches: simulations?.filter(s => s.simulation_type === 'search').length || 0,
          savings: 0 // Calculate based on simulation results
        };

        setUserStats(stats);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const baseMenuItems = [
    { icon: <Home className="w-5 h-5" />, label: 'Accueil', active: true },
    { icon: <Search className="w-5 h-5" />, label: 'SH Classification' },
    { icon: <Calculator className="w-5 h-5" />, label: 'Calcul Droit' },
    { icon: <FileText className="w-5 h-5" />, label: 'Recherche Tarif' },
    { icon: <Shield className="w-5 h-5" />, label: 'Réglementation' },
    { icon: <BarChart3 className="w-5 h-5" />, label: 'Simulateur' },
    { icon: <Settings className="w-5 h-5" />, label: 'Paramètres' },
  ];

  const adminMenuItems = [
    { icon: <Users className="w-5 h-5" />, label: 'Gestion Utilisateurs', path: '/admin/users' },
    { icon: <DollarSign className="w-5 h-5" />, label: 'Gestion Tarifs', path: '/admin/pricing' },
    { icon: <Search className="w-5 h-5" />, label: 'Gestion SH', path: '/admin/sh-classifications' },
    { icon: <Calculator className="w-5 h-5" />, label: 'Gestion Calculs', path: '/admin/calculations' },
    { icon: <FileText className="w-5 h-5" />, label: 'Gestion Tarifs', path: '/admin/tariffs' },
    { icon: <Shield className="w-5 h-5" />, label: 'Gestion Réglementations', path: '/admin/regulations' },
    { icon: <Bell className="w-5 h-5" />, label: 'Gestion Actualités', path: '/admin/news' },
  ];

  const menuItems = isAdmin ? [...baseMenuItems, ...adminMenuItems] : baseMenuItems;

  const statsCards = [
    {
      title: 'Classifications',
      value: userStats.classifications.toString(),
      change: '+0%',
      icon: <Search className="w-8 h-8 text-teal-600" />,
      color: 'bg-teal-50'
    },
    {
      title: 'Simulations',
      value: userStats.simulations.toString(),
      change: '+0%',
      icon: <BarChart3 className="w-8 h-8 text-blue-600" />,
      color: 'bg-blue-50'
    },
    {
      title: 'Recherches',
      value: userStats.searches.toString(),
      change: '+0%',
      icon: <FileText className="w-8 h-8 text-purple-600" />,
      color: 'bg-purple-50'
    },
    {
      title: 'Économies',
      value: `${userStats.savings} DZD`,
      change: '+0%',
      icon: <DollarSign className="w-8 h-8 text-green-600" />,
      color: 'bg-green-50'
    }
  ];

  const quickActions = [
    {
      title: 'SH Classification',
      description: 'Classifier une nouvelle marchandise',
      icon: <Search className="w-6 h-6" />,
      color: 'bg-teal-600 hover:bg-teal-700'
    },
    {
      title: 'Calcul Droit',
      description: 'Calculer les droits de douane',
      icon: <Calculator className="w-6 h-6" />,
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      title: 'Recherche Tarif',
      description: 'Rechercher dans le tarif douanier',
      icon: <FileText className="w-6 h-6" />,
      color: 'bg-purple-600 hover:bg-purple-700'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Chargement du tableau de bord...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-white shadow-lg transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {!sidebarCollapsed && (
              <h1 className="text-xl font-bold text-slate-800">tarifdz.ia</h1>
            )}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-5 h-5 text-gray-600" />
              ) : (
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.path || "#"}
                  onClick={(e) => {
                    if (item.path) {
                      e.preventDefault();
                      navigate(item.path);
                    }
                  }}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    item.active 
                      ? 'bg-teal-50 text-teal-700 border-r-2 border-teal-600' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {item.icon}
                  {!sidebarCollapsed && (
                    <span className="font-medium">{item.label}</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 max-w-lg">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
                  <Bell className="w-5 h-5" />
                </button>
                
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center space-x-3 p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-teal-600" />
                    </div>
                    <span className="font-medium">{profile?.full_name || 'Utilisateur'}</span>
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1">
                      <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Profil</a>
                      <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Paramètres</a>
                      <div className="border-t border-gray-200 my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        Se déconnecter
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Tableau de bord</h1>
            <p className="text-gray-600">Bienvenue sur votre assistant douanier intelligent</p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsCards.map((card, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${card.color} p-3 rounded-lg`}>
                    {card.icon}
                  </div>
                  <span className="text-green-600 text-sm font-medium">
                    {card.change}
                  </span>
                </div>
                <h3 className="text-gray-600 text-sm font-medium mb-1">{card.title}</h3>
                <p className="text-2xl font-bold text-slate-800">{card.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quick Actions */}
            <div className="lg:col-span-1">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Accès rapide</h2>
              <div className="space-y-4">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    className={`w-full ${action.color} text-white p-4 rounded-xl text-left transition-colors group`}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      {action.icon}
                      <h3 className="font-semibold">{action.title}</h3>
                    </div>
                    <p className="text-white/80 text-sm">{action.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* News Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-800">Actualités douanières</h2>
                <button className="text-teal-600 hover:text-teal-700 font-medium flex items-center">
                  Voir tout
                  <ExternalLink className="w-4 h-4 ml-1" />
                </button>
              </div>
              
              <div className="space-y-4">
                {newsItems.map((news, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="flex gap-4">
                      <img
                        src={news.image_url || 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=300'}
                        alt={news.title}
                        className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-slate-800 hover:text-teal-600 cursor-pointer">
                            {news.title}
                          </h3>
                          <span className="text-gray-500 text-sm whitespace-nowrap ml-4">
                            {new Date(news.created_at).toLocaleDateString('fr-FR')}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm">{news.excerpt}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}