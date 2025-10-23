import React, { useState, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const clickTimeoutRef = useRef(null);

  const isActive = (path) => location.pathname === path;

  const handleLogoClick = (e) => {
    e.preventDefault();
    
    const newClickCount = clickCount + 1;
    setClickCount(newClickCount);
    
    // Limpar timeout anterior se existir
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
    }
    
    // Se chegou a 5 cliques, redirecionar para admin
    if (newClickCount >= 5) {
      setClickCount(0);
      navigate('/admin');
      return;
    }
    
    // Resetar contador após 2 segundos
    clickTimeoutRef.current = setTimeout(() => {
      setClickCount(0);
    }, 2000);
    
    // Se for o primeiro clique, navegar para home
    if (newClickCount === 1) {
      navigate('/');
    }
  };

  const navItems = [
    { path: '/', label: 'Início' },
    { path: '/portfolio', label: 'Portfólio' },
    { path: '/orcamento', label: 'Orçamento' },
    { path: '/crie-sua-planta', label: '🏠 Crie sua Planta (IA)', special: true },
    { path: '/contato', label: 'Contato' },
    { path: '/por-que-contratar', label: 'Por que contratar' },
    { path: '/quem-somos', label: 'Quem Somos' }
  ];

  return (
    <nav className="fixed top-0 w-full z-50 header-blue border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo - clique múltiplo para admin */}
          <button 
            onClick={handleLogoClick}
            className="text-2xl font-bold text-white hover:text-yellow-300 transition-colors cursor-pointer"
          >
            JOÃO RIBEIRO
          </button>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`transition-colors ${
                  item.special
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-lg font-semibold shadow-lg transform hover:scale-105 transition-all duration-200 text-white'
                    : isActive(item.path)
                    ? 'text-yellow-300'
                    : 'text-white hover:text-yellow-300'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/20 pt-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-left transition-colors ${
                    item.special
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-lg font-semibold shadow-lg text-white'
                      : isActive(item.path)
                      ? 'text-yellow-300'
                      : 'text-white hover:text-yellow-300'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
