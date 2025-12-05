import React from 'react';
import { UserType } from '../../types';

interface FooterProps {
    onNavigate: (sectionId: string, type: UserType) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 flex items-center">
               <div className="w-8 h-8 bg-rose-500 rounded flex items-center justify-center text-white mr-2">M</div>
               MatchCare
            </h3>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              La plataforma líder en verificación automatizada de cuidadores y personal sociosanitario. Seguridad, rapidez y cumplimiento normativo para tu negocio.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Producto</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => onNavigate('solutions', 'business')} className="hover:text-rose-500 transition-colors text-left w-full text-left">Detección de Fraude</button></li>
              <li><button onClick={() => onNavigate('solutions', 'business')} className="hover:text-rose-500 transition-colors text-left w-full text-left">Compliance</button></li>
              <li><button onClick={() => onNavigate('api', 'business')} className="hover:text-rose-500 transition-colors text-left w-full text-left">Integración API</button></li>
              <li><button onClick={() => onNavigate('success-stories', 'business')} className="hover:text-rose-500 transition-colors text-left w-full text-left">Casos de Éxito</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Empresa</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button className="hover:text-rose-500 transition-colors w-full text-left">Sobre Nosotros</button></li>
              <li><button className="hover:text-rose-500 transition-colors w-full text-left">Contacto Ventas</button></li>
              <li><button className="hover:text-rose-500 transition-colors w-full text-left">Blog Corporativo</button></li>
              <li><button className="hover:text-rose-500 transition-colors w-full text-left">Aviso Legal y Privacidad</button></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-600 text-sm">
          &copy; {new Date().getFullYear()} MatchCare Solutions S.L. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;