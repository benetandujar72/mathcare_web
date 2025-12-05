import React, { useState } from 'react';
import Header from './components/Layout/Header';
import { Hero } from './components/Landing/Hero';
import RequestHelpForm from './components/Forms/RequestHelpForm';
import ServiceCard from './components/Landing/ServiceCard';
import FamilyDashboard from './components/Dashboard/FamilyDashboard';
import Footer from './components/Layout/Footer';
import { 
  SOLUTIONS, HOW_IT_WORKS, PRICING_PLANS, MOBILE_FEATURES, 
  FAMILY_SERVICES, TRUST_REASONS, FAMILY_TESTIMONIALS, AWARDS,
  BUSINESS_CASE_STUDIES
} from './constants';
import { ViewState, AccessSettings, UserType } from './types';
import { AlertTriangle, Check, Download, Star, Quote, Award, ThumbsUp, ChevronRight, ChevronLeft, Code, Database, Lock, TrendingUp } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('landing');
  const [userType, setUserType] = useState<UserType>('family');
  const [settings, setSettings] = useState<AccessSettings>({
    largeText: false,
    highContrast: false,
  });
  const [showAllReviews, setShowAllReviews] = useState(false);

  const toggleSetting = (key: keyof AccessSettings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSetView = (view: ViewState) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentView(view);
  };

  const handleNavigate = (sectionId: string, targetUserType: UserType) => {
    if (userType !== targetUserType) {
        setUserType(targetUserType);
    }
    
    if (currentView !== 'landing') {
        setCurrentView('landing');
    }
    
    // Allow time for state updates and rendering
    setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }, 100);
  };

  const handleOpenDocs = () => {
    alert("Redirigiendo al Portal de Desarrolladores...\n\n(Simulación: https://docs.matchcare.es/api-reference)");
  };

  const containerClasses = `
    min-h-screen flex flex-col transition-all duration-300 font-sans
    ${settings.highContrast ? 'contrast-125' : ''}
    ${settings.largeText ? 'text-lg' : 'text-base'}
  `;

  return (
    <div className={containerClasses}>
      <Header 
        setView={handleSetView} 
        currentView={currentView}
        settings={settings}
        toggleSetting={toggleSetting}
        userType={userType}
        setUserType={setUserType}
        onNavigate={handleNavigate}
      />

      <main className="flex-grow">
        {currentView === 'landing' && (
          <div className="animate-in fade-in duration-500">
            <Hero setView={handleSetView} userType={userType} />

            {/* ========================================================= */}
            {/* BUSINESS CONTENT (B2B) */}
            {/* ========================================================= */}
            {userType === 'business' && (
              <>
                {/* PROBLEM SECTION */}
                <section className="bg-slate-900 py-20 text-white">
                  <div className="max-w-4xl mx-auto px-4 text-center">
                    <div className="inline-block p-3 bg-rose-500/20 rounded-full mb-6">
                        <AlertTriangle className="text-rose-500 w-10 h-10" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-tight">
                      El fraude en la contratación de cuidadores es real.
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mt-12">
                        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-rose-500/50 transition-colors">
                          <p className="text-slate-300 leading-relaxed">
                            <span className="text-white font-bold block mb-2 text-lg">Riesgo</span>
                            CVs inflados, títulos falsos y referencias inventadas ponen en riesgo a las personas mayores.
                          </p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-rose-500/50 transition-colors">
                          <p className="text-slate-300 leading-relaxed">
                            <span className="text-white font-bold block mb-2 text-lg">Coste</span>
                            Comprobar todo a mano lleva horas a tu equipo de RRHH y aun así se escapan casos.
                          </p>
                        </div>
                        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-rose-500/50 transition-colors">
                          <p className="text-slate-300 leading-relaxed">
                            <span className="text-white font-bold block mb-2 text-lg">Consecuencias</span>
                            Un solo error puede acabar en denuncia, sanciones graves y un daño reputacional irreversible.
                          </p>
                        </div>
                    </div>
                  </div>
                </section>
                
                {/* SOLUTION SECTION */}
                <section className="py-24 bg-white" id="solutions">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="text-center mb-20">
                        <h2 className="text-brand-900 text-3xl md:text-4xl font-extrabold mb-4">
                          MatchCare Hiring Suite
                        </h2>
                        <p className="text-xl text-slate-500">Todo el proceso de verificación en una sola plataforma</p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {SOLUTIONS.map((sol, idx) => {
                            const Icon = sol.icon;
                            return (
                              <div key={idx} className="bg-slate-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 group">
                                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                                    <Icon size={32} className="text-brand-600" />
                                  </div>
                                  <h3 className="text-2xl font-bold text-slate-800 mb-6">{sol.title}</h3>
                                  <ul className="space-y-4">
                                    {sol.description.map((item, i) => (
                                        <li key={i} className="flex items-start text-slate-600">
                                          <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                          <span>{item}</span>
                                        </li>
                                    ))}
                                  </ul>
                              </div>
                            )
                        })}
                      </div>
                  </div>
                </section>

                {/* API INTEGRATION SECTION */}
                <section className="py-24 bg-slate-950 text-white overflow-hidden relative" id="api">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-900/20 to-transparent"></div>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="flex flex-col lg:flex-row items-center gap-16">
                            <div className="lg:w-1/2">
                                <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-sm font-bold mb-6 border border-brand-500/30">
                                    <Code size={16} className="mr-2"/> API First
                                </div>
                                <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Integración potente con tus sistemas actuales.</h2>
                                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                                    Conecta MatchCare con tu ATS, CRM o ERP en minutos. Automatiza la creación de candidatos, la solicitud de documentos y la recepción de informes de riesgo.
                                </p>
                                <div className="space-y-4">
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center mr-4">
                                            <Database className="text-brand-400" size={20}/>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white">Webhooks en tiempo real</h4>
                                            <p className="text-sm text-slate-500">Recibe notificaciones instantáneas de cambios de estado.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center mr-4">
                                            <Lock className="text-brand-400" size={20}/>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white">Seguridad Empresarial</h4>
                                            <p className="text-sm text-slate-500">Cifrado AES-256, SOC2 Type II y cumplimiento RGPD.</p>
                                        </div>
                                    </div>
                                </div>
                                <button 
                                    onClick={handleOpenDocs}
                                    className="mt-10 bg-brand-600 hover:bg-brand-500 text-white px-8 py-3 rounded-xl font-bold transition-colors flex items-center shadow-lg transform hover:-translate-y-0.5"
                                >
                                    Leer Documentación <ChevronRight size={16} className="ml-2"/>
                                </button>
                            </div>
                            <div className="lg:w-1/2 w-full">
                                <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-6 font-mono text-xs md:text-sm overflow-hidden relative">
                                    <div className="flex space-x-2 mb-4">
                                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    </div>
                                    <div className="text-purple-400">const <span className="text-blue-400">matchCare</span> = require(<span className="text-green-400">'@matchcare/sdk'</span>);</div>
                                    <br/>
                                    <div className="text-slate-400">// Verificar un candidato</div>
                                    <div className="text-purple-400">const <span className="text-yellow-200">report</span> = <span className="text-purple-400">await</span> matchCare.candidates.<span className="text-blue-400">verify</span>({'{'}</div>
                                    <div className="pl-4 text-sky-300">firstName: <span className="text-green-400">'Laura'</span>,</div>
                                    <div className="pl-4 text-sky-300">lastName: <span className="text-green-400">'García'</span>,</div>
                                    <div className="pl-4 text-sky-300">documents: [<span className="text-green-400">'./cv.pdf'</span>, <span className="text-green-400">'./dni.jpg'</span>]</div>
                                    <div className="text-white">{'}'});</div>
                                    <br/>
                                    <div className="text-purple-400">if <span className="text-white">(</span>report.riskScore &gt; <span className="text-orange-400">75</span><span className="text-white">) {</span></div>
                                    <div className="pl-4 text-blue-400">console.log(<span className="text-green-400">'⚠️ Revisión manual requerida'</span>);</div>
                                    <div className="text-white">{'}'}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* HOW IT WORKS */}
                <section className="py-20 bg-brand-900 text-white overflow-hidden relative">
                   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                      <div className="text-center mb-16">
                         <h2 className="text-3xl md:text-4xl font-extrabold">Cómo funciona</h2>
                         <p className="mt-4 text-slate-300">De la recepción del CV a la contratación segura</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                         {HOW_IT_WORKS.map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center">
                               <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center font-bold text-xl shadow-lg border-4 border-brand-900 mb-4">
                                  {step.number}
                               </div>
                               <h4 className="font-bold text-lg mb-2 text-white">{step.title}</h4>
                               <p className="text-sm text-slate-400">{step.description}</p>
                            </div>
                         ))}
                      </div>
                   </div>
                </section>

                {/* SUCCESS STORIES SECTION */}
                <section className="py-24 bg-gray-50" id="success-stories">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-extrabold text-brand-900 mb-4">Empresas líderes confían en MatchCare</h2>
                            <p className="text-lg text-slate-600">Resultados reales en las residencias más exigentes de España.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {BUSINESS_CASE_STUDIES.map((study, idx) => (
                                <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all">
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="font-bold text-slate-400 text-sm tracking-widest uppercase">{study.logo}</div>
                                        <TrendingUp className="text-green-500" size={24}/>
                                    </div>
                                    <div className="text-5xl font-extrabold text-brand-600 mb-4">{study.metric}</div>
                                    <p className="text-slate-600 font-medium mb-2">{study.company}</p>
                                    <p className="text-slate-500 text-sm">{study.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* MOBILE APPS */}
                <section className="py-20 bg-white">
                   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="bg-brand-50 rounded-3xl shadow-none overflow-hidden border border-brand-100 flex flex-col lg:flex-row">
                          <div className="p-10 lg:w-1/2 flex flex-col justify-center">
                             <h3 className="text-3xl font-extrabold text-brand-900 mb-6">Apps nativas para profesionales</h3>
                             <div className="space-y-6 mb-10">
                                {MOBILE_FEATURES.map((feat, idx) => {
                                   const Icon = feat.icon;
                                   return (
                                      <div key={idx} className="flex items-center">
                                         <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-4 text-brand-600 shadow-sm">
                                            <Icon size={24} />
                                         </div>
                                         <p className="text-lg text-slate-700 font-medium">{feat.text}</p>
                                      </div>
                                   )
                                })}
                             </div>
                             <div className="flex gap-4">
                                <button className="flex items-center bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-slate-800 transition-colors">
                                   <Download size={20} className="mr-2" /> App Store
                                </button>
                                <button className="flex items-center bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-slate-800 transition-colors">
                                   <Download size={20} className="mr-2" /> Google Play
                                </button>
                             </div>
                          </div>
                          <div className="bg-white lg:w-1/2 relative min-h-[400px] flex items-center justify-center">
                              <div className="bg-slate-900 rounded-[3rem] p-4 w-64 shadow-2xl border-4 border-slate-800 translate-y-8">
                                 <div className="bg-white rounded-[2.5rem] overflow-hidden h-[400px] w-full relative p-6">
                                    <div className="absolute top-0 w-full h-6 bg-slate-100 left-0"></div>
                                    <div className="mt-8 space-y-4">
                                       <div className="h-20 bg-brand-50 rounded-xl"></div>
                                       <div className="h-4 bg-gray-100 rounded w-2/3"></div>
                                       <div className="h-24 bg-rose-50 rounded-xl border-dashed border-2 border-rose-200 flex items-center justify-center text-rose-400 font-bold">
                                          ESCANEAR DNI
                                       </div>
                                    </div>
                                 </div>
                              </div>
                          </div>
                      </div>
                   </div>
                </section>

                {/* PRICING */}
                <section className="py-24 bg-gray-50" id="pricing">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-extrabold text-brand-900">Planes Flexibles</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {PRICING_PLANS.map((plan, idx) => (
                                <div key={idx} className={`relative rounded-2xl p-8 flex flex-col ${plan.highlight ? 'bg-slate-900 text-white shadow-2xl scale-105 border-rose-500 border-2' : 'bg-white border-2 border-slate-100 text-slate-800 shadow-sm'}`}>
                                    {plan.highlight && (
                                       <div className="absolute top-0 right-0 bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-lg">POPULAR</div>
                                    )}
                                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                                    <p className={`text-sm mb-6 ${plan.highlight ? 'text-slate-300' : 'text-slate-500'}`}>{plan.target}</p>
                                    <div className="text-3xl font-extrabold mb-8">{plan.price}</div>
                                    <ul className="flex-grow space-y-4 mb-8">
                                       {plan.features.map((feat, i) => (
                                          <li key={i} className="flex items-start">
                                             <Check size={20} className={`mr-3 flex-shrink-0 ${plan.highlight ? 'text-rose-500' : 'text-brand-500'}`} />
                                             <span className="text-sm font-medium">{feat}</span>
                                          </li>
                                       ))}
                                    </ul>
                                    <button className={`w-full py-4 rounded-xl font-bold transition-colors ${plan.highlight ? 'bg-rose-500 hover:bg-rose-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'}`}>
                                       {plan.cta}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
              </>
            )}

            {/* ========================================================= */}
            {/* FAMILY CONTENT (B2C) */}
            {/* ========================================================= */}
            {userType === 'family' && (
              <>
                {/* SERVICES GRID */}
                <section className="py-20 bg-gray-50" id="services">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Nos adaptamos al tipo de cuidado de la persona mayor</h2>
                        </div>
                        
                        {/* Internal Services */}
                        <div className="mb-16">
                            <h3 className="text-xl font-bold text-rose-500 mb-8 text-center uppercase tracking-wider">
                                Servicio de Cuidados Internos
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {FAMILY_SERVICES.filter(s => s.category === 'internal').map((service, idx) => (
                                    <ServiceCard key={idx} service={service} onClick={() => handleSetView('form')} />
                                ))}
                            </div>
                        </div>

                        {/* External Services */}
                        <div>
                            <h3 className="text-xl font-bold text-amber-500 mb-8 text-center uppercase tracking-wider">
                                Servicio de Cuidados Externos
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {FAMILY_SERVICES.filter(s => s.category === 'external').map((service, idx) => (
                                    <ServiceCard key={idx} service={service} onClick={() => handleSetView('form')} />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* REVIEWS & OPINIONS - "EKOMI STYLE" */}
                <section className="bg-white py-16" id="opinions">
                    <div className="max-w-7xl mx-auto px-4">
                        
                        {/* Gold Seal Header */}
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-extrabold text-slate-900 mb-2">Opiniones de clientes MatchCare</h2>
                            <p className="text-xl text-slate-600 font-medium mb-8">
                                ¡Tenemos el sello de oro gracias a las reseñas positivas de las familias!
                            </p>
                            
                            {/* eKomi Badge Simulation */}
                            <div className="inline-flex items-center bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                <div className="flex flex-col items-end mr-4">
                                    <span className="text-3xl font-extrabold text-yellow-500 leading-none">10/10</span>
                                    <div className="flex text-yellow-500 mt-1">
                                        {[...Array(5)].map((_,i) => <Star key={i} size={16} fill="currentColor"/>)}
                                    </div>
                                </div>
                                <div className="h-12 w-px bg-gray-200 mx-2"></div>
                                <div className="flex items-center">
                                    <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center border-4 border-yellow-200 shadow-inner">
                                        <ThumbsUp className="text-white" size={32}/>
                                    </div>
                                    <div className="ml-3 text-left">
                                        <div className="font-bold text-slate-800 text-lg leading-tight">Sello de Oro</div>
                                        <div className="text-xs text-slate-500">Valoraciones verificadas</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Testimonials Grid/Carousel */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            {FAMILY_TESTIMONIALS.slice(0, showAllReviews ? undefined : 3).map((t, i) => (
                                <div key={i} className="bg-slate-50 p-8 rounded-2xl relative group hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                                    <Quote className="absolute top-6 right-6 text-slate-200 group-hover:text-rose-200 transition-colors" size={40} />
                                    <div className="flex items-center mb-4">
                                        <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center font-bold text-rose-500 text-xl mr-3">
                                            {t.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">{t.name}</h4>
                                            <div className="flex text-yellow-400 text-xs">
                                                {[...Array(5)].map((_, idx) => <Star key={idx} size={12} fill="currentColor" />)}
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-slate-600 text-sm leading-relaxed">{t.text}</p>
                                </div>
                            ))}
                        </div>

                         <div className="text-center mb-20">
                            <h3 className="text-3xl font-extrabold text-slate-900 mb-8">¡Más familias siguen confiando en MatchCare!</h3>
                             <button 
                                onClick={() => setShowAllReviews(!showAllReviews)}
                                className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform hover:-translate-y-1"
                             >
                                 {showAllReviews ? 'VER MENOS OPINIONES' : 'VER MÁS OPINIONES'}
                             </button>
                         </div>
                    </div>
                </section>

                {/* WHY TRUST US - "Por qué confiar" */}
                <section className="bg-gray-50 py-20">
                    <div className="max-w-7xl mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center text-rose-500 mb-12">¿Por qué confiar en MatchCare?</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                             {TRUST_REASONS.map((reason, idx) => {
                                 const Icon = reason.icon;
                                 return (
                                     <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm text-center flex flex-col items-center h-full hover:shadow-md transition-shadow">
                                         <div className="mb-6 relative">
                                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                                                <Icon size={40} className="text-slate-700" strokeWidth={1.5} />
                                            </div>
                                            {/* Decorative element */}
                                            <div className="absolute top-0 right-0 w-6 h-6 bg-rose-400 rounded-full opacity-20"></div>
                                         </div>
                                         <h3 className="font-bold text-slate-900 mb-2 px-2 text-lg">{reason.title}</h3>
                                         <p className="text-slate-500 text-sm px-2">{reason.description}</p>
                                     </div>
                                 )
                             })}
                        </div>
                    </div>
                </section>

                {/* AWARDS FOOTER */}
                <section className="py-16 bg-white border-t border-gray-100">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <h3 className="text-xl font-bold text-amber-500 mb-10">Premios otorgados a MatchCare</h3>
                        <div className="flex flex-wrap justify-center gap-12 opacity-80">
                            {AWARDS.map((award, idx) => (
                                <div key={idx} className="flex flex-col items-center max-w-[150px]">
                                    <Award size={48} className="text-amber-400 mb-3" strokeWidth={1} />
                                    <div className="font-bold text-slate-800 text-xs uppercase tracking-wide mb-1">{award.title}</div>
                                    <div className="text-[10px] text-slate-400 font-bold">{award.organization}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
              </>
            )}

          </div>
        )}

        {currentView === 'form' && (
          <RequestHelpForm setView={handleSetView} />
        )}

        {currentView === 'dashboard' && (
          <FamilyDashboard />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;