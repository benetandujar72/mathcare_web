import React from 'react';
import { Menu, Type, Sun, Briefcase, Users } from 'lucide-react';
import { ViewState, AccessSettings, UserType } from '../../types';

interface HeaderProps {
  setView: (view: ViewState) => void;
  currentView: ViewState;
  settings: AccessSettings;
  toggleSetting: (key: keyof AccessSettings) => void;
  userType: UserType;
  setUserType: (type: UserType) => void;
  onNavigate: (sectionId: string, type: UserType) => void;
}

const Header: React.FC<HeaderProps> = ({ setView, currentView, settings, toggleSetting, userType, setUserType, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navClasses = "hover:text-brand-600 transition-colors cursor-pointer px-3 py-2 rounded-lg hover:bg-brand-50 font-medium";
  const activeNavClasses = "text-brand-700 bg-brand-50 font-bold";

  const handleNavClick = (sectionId: string, type: UserType) => {
    onNavigate(sectionId, type);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm transition-all ${settings.largeText ? 'py-4' : 'py-3'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => setView('landing')}>
            <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold text-xl mr-2 shadow-md">
              M
            </div>
            <span className={`font-bold text-slate-800 tracking-tight ${settings.largeText ? 'text-3xl' : 'text-2xl'}`}>
              Match<span className="text-rose-500">Care</span> 
              <span className="text-xs font-normal text-slate-500 ml-1 border border-slate-200 px-1 rounded uppercase">
                {userType === 'business' ? 'Business' : 'Familias'}
              </span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-2 text-slate-600">
            {/* User Type Switcher */}
            <div className="bg-gray-100 p-1 rounded-lg flex items-center mr-6">
              <button 
                onClick={() => setUserType('family')}
                className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-all ${userType === 'family' ? 'bg-white text-rose-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Users size={16} className="mr-2"/> Soy Familia
              </button>
              <button 
                onClick={() => setUserType('business')}
                className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-all ${userType === 'business' ? 'bg-white text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Briefcase size={16} className="mr-2"/> Soy Empresa
              </button>
            </div>

            <button onClick={() => setView('landing')} className={`${navClasses} ${currentView === 'landing' ? activeNavClasses : ''}`}>
               Inicio
            </button>
            
            {userType === 'family' ? (
              <>
                <button onClick={() => handleNavClick('services', 'family')} className={navClasses}>Servicios</button>
                <button onClick={() => handleNavClick('opinions', 'family')} className={navClasses}>Opiniones</button>
              </>
            ) : (
              <>
                <button onClick={() => handleNavClick('solutions', 'business')} className={navClasses}>Soluciones</button>
                <button onClick={() => handleNavClick('pricing', 'business')} className={navClasses}>Precios</button>
              </>
            )}
            
            <div className="h-6 w-px bg-gray-300 mx-2"></div>

            {/* Accessibility Tools */}
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-full">
              <button 
                onClick={() => toggleSetting('largeText')}
                className={`p-2 rounded-full transition-colors ${settings.largeText ? 'bg-white shadow text-brand-600' : 'text-gray-500 hover:text-gray-700'}`}
                title="Aumentar texto"
              >
                <Type size={18} />
              </button>
              <button 
                onClick={() => toggleSetting('highContrast')}
                className={`p-2 rounded-full transition-colors ${settings.highContrast ? 'bg-slate-800 text-white shadow' : 'text-gray-500 hover:text-gray-700'}`}
                title="Alto contraste"
              >
                <Sun size={18} />
              </button>
            </div>

            <div className="h-6 w-px bg-gray-300 mx-2"></div>

            {/* Actions */}
            <button 
              onClick={() => setView('dashboard')}
              className="flex items-center text-slate-700 hover:text-brand-600 font-medium px-3"
            >
              Acceso {userType === 'family' ? 'Familia' : 'Clientes'}
            </button>

            <button 
              onClick={() => setView('form')}
              className={`bg-rose-500 hover:bg-rose-600 text-white px-5 py-2.5 rounded-lg font-bold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center ${settings.largeText ? 'text-lg' : 'text-base'}`}
            >
              {userType === 'family' ? 'Pedir Presupuesto' : 'Ver Demo'}
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-4">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 p-2"
              aria-label="Abrir menú"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-4 shadow-lg absolute w-full left-0 animate-in slide-in-from-top-5 max-h-[90vh] overflow-y-auto">
          <div className="flex flex-col space-y-4">
            <div className="flex space-x-2 bg-gray-50 p-2 rounded-xl">
               <button onClick={() => setUserType('family')} className={`flex-1 py-2 text-center rounded-lg font-medium ${userType === 'family' ? 'bg-white shadow text-rose-600' : 'text-gray-500'}`}>Familia</button>
               <button onClick={() => setUserType('business')} className={`flex-1 py-2 text-center rounded-lg font-medium ${userType === 'business' ? 'bg-white shadow text-brand-600' : 'text-gray-500'}`}>Empresa</button>
            </div>

            <button onClick={() => { setView('landing'); setMobileMenuOpen(false); }} className="text-left font-medium text-lg text-slate-700">Inicio</button>
            {userType === 'family' ? (
                <>
                  <button onClick={() => handleNavClick('services', 'family')} className="text-left font-medium text-lg text-slate-700">Servicios</button>
                  <button onClick={() => handleNavClick('opinions', 'family')} className="text-left font-medium text-lg text-slate-700">Opiniones</button>
                </>
            ) : (
                <>
                  <button onClick={() => handleNavClick('solutions', 'business')} className="text-left font-medium text-lg text-slate-700">Soluciones</button>
                  <button onClick={() => handleNavClick('pricing', 'business')} className="text-left font-medium text-lg text-slate-700">Precios</button>
                </>
            )}

            <button 
              onClick={() => { setView('form'); setMobileMenuOpen(false); }}
              className="bg-brand-900 text-white w-full py-3 rounded-xl font-bold text-center shadow-md"
            >
              {userType === 'family' ? 'Solicitar Ayuda' : 'Agendar Demo'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;