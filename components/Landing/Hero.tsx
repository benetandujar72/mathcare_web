import React from 'react';
import { ViewState, UserType } from '../../types';
import { CheckCircle, Play, ShieldCheck, Clock, FileWarning, Star, Phone, ArrowRight, Check } from 'lucide-react';

interface HeroProps {
  setView: (view: ViewState) => void;
  userType: UserType;
}

export const Hero: React.FC<HeroProps> = ({ setView, userType }) => {
  return (
    <div className={`relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 ${userType === 'business' ? 'bg-white' : 'bg-gradient-to-br from-brand-50 via-white to-rose-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="z-10 animate-in fade-in slide-in-from-left-5 duration-700">
            
            {userType === 'family' ? (
                <>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-rose-100 text-rose-600 text-sm font-bold mb-6">
                        <Star size={16} className="mr-1 fill-current"/> +85.000 familias confían en nosotros
                    </div>
                    <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl mb-6 leading-tight">
                        Una atención cercana, <span className="text-rose-500">humana</span> y de calidad.
                    </h1>
                    <p className="mt-4 text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
                        Encuentra a la cuidadora ideal en menos de 48 horas. Verificamos experiencia y referencias para tu tranquilidad.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button 
                            onClick={() => setView('form')}
                            className="flex items-center justify-center bg-rose-500 hover:bg-rose-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                        >
                            Encontrar Cuidadora
                        </button>
                    </div>
                </>
            ) : (
                <>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-sm font-bold mb-6">
                        <ShieldCheck size={16} className="mr-1"/> Hiring Suite para Residencias
                    </div>
                    <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl mb-6 leading-tight">
                        Selección automatizada de <span className="text-brand-600">cuidadores</span>.
                    </h1>
                    <p className="text-xl font-medium text-slate-500 mb-2">
                        Detecta fraudes. Cumple normativa.
                    </p>
                    <p className="mt-4 text-lg text-slate-600 mb-8 max-w-lg">
                        MatchCare Hiring Suite verifica CVs, documentos y antecedentes para que contrates solo profesionales fiables.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button 
                            onClick={() => setView('form')}
                            className="flex items-center justify-center bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                        >
                            Solicitar Demo
                        </button>
                        <button 
                            className="flex items-center justify-center bg-white border-2 border-slate-200 hover:border-brand-500 text-slate-700 hover:text-brand-600 px-8 py-4 rounded-xl font-bold text-lg transition-all"
                        >
                            <Play size={20} className="mr-2 fill-current" /> Ver Video
                        </button>
                    </div>
                </>
            )}

            {/* Shared Trust Signals */}
            <div className="mt-10 flex items-center space-x-6 text-sm text-slate-500 font-medium">
               <div className="flex items-center"><CheckCircle size={16} className="text-green-500 mr-2"/> {userType === 'family' ? 'Personal verificado' : 'Detección IA'}</div>
               <div className="flex items-center"><CheckCircle size={16} className="text-green-500 mr-2"/> {userType === 'family' ? 'Sustitución gratuita' : 'Compliance RGPD'}</div>
            </div>
          </div>

          {/* Right Column: Visual */}
          <div className="relative animate-in fade-in slide-in-from-right-5 duration-700 delay-200">
             {userType === 'family' ? (
                // Family Mode: Lead Form & Image
                <div className="relative">
                    <img 
                      src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                      alt="Cuidado de mayores"
                      className="rounded-3xl shadow-2xl object-cover h-[500px] w-full"
                    />
                    
                    {/* Floating Lead Form Card */}
                    <div className="absolute top-1/2 -translate-y-1/2 -left-12 hidden lg:block bg-white p-6 rounded-2xl shadow-xl border border-rose-100 w-80">
                        <div className="text-center mb-4">
                            <h3 className="font-bold text-rose-600 text-lg">¿Te llamamos?</h3>
                            <p className="text-xs text-slate-500">Asesoramiento gratuito en 15 min</p>
                        </div>
                        <div className="space-y-3">
                            <input type="text" placeholder="Nombre" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-rose-200 outline-none"/>
                            <input type="tel" placeholder="Teléfono" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-rose-200 outline-none"/>
                            <button className="w-full bg-rose-500 text-white font-bold py-2 rounded-lg hover:bg-rose-600 transition-colors shadow-md">
                                Solicitar Llamada
                            </button>
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-center text-xs text-gray-400">
                             <ShieldCheck size={12} className="mr-1"/> Tus datos están 100% seguros
                        </div>
                    </div>
                </div>
             ) : (
                // Business Mode: Dashboard SaaS Visual
                <div className="relative">
                    <div className="absolute -inset-4 bg-brand-50 rounded-full blur-3xl opacity-60"></div>
                    <div className="relative rounded-2xl shadow-2xl bg-white border border-slate-100 overflow-hidden">
                        <div className="bg-slate-900 px-4 py-3 flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                        <img 
                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80" 
                        alt="Dashboard de Recursos Humanos"
                        className="w-full h-auto opacity-90"
                        />
                        
                        {/* Floating "Risk Score" Card */}
                        <div className="absolute bottom-8 -left-4 bg-white p-4 rounded-xl shadow-xl border-l-4 border-rose-500 max-w-xs animate-bounce-slow">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-bold text-slate-800">Risk Score</span>
                                <span className="bg-rose-100 text-rose-700 text-xs font-bold px-2 py-1 rounded">ALTO RIESGO</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                                <div className="bg-rose-500 h-2 rounded-full" style={{width: '85%'}}></div>
                            </div>
                            <p className="text-xs text-slate-500">Detectada inconsistencia en título oficial.</p>
                        </div>
                    </div>
                </div>
             )}

        </div>
      </div>
    </div>
  );
};