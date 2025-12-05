import React from 'react';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, Tooltip, XAxis } from 'recharts';
import { Calendar, AlertTriangle, Activity, Phone, Sun, Pill, User, MessageSquare } from 'lucide-react';
import { MOCK_AGENDA, MOCK_INCIDENTS } from '../../constants';

const data = [
  { name: 'Lun', mood: 80, activity: 60 },
  { name: 'Mar', mood: 85, activity: 70 },
  { name: 'Mie', mood: 75, activity: 65 },
  { name: 'Jue', mood: 90, activity: 80 },
  { name: 'Vie', mood: 85, activity: 75 },
  { name: 'Sab', mood: 95, activity: 90 },
  { name: 'Dom', mood: 90, activity: 85 },
];

const FamilyDashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-gray-50 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <h2 className="text-3xl font-bold text-gray-800">Hola, Carmen 👋</h2>
            <p className="text-gray-500 mt-1">Aquí tienes el resumen del cuidado de <strong>Antonio</strong> hoy.</p>
        </div>
        <div className="flex items-center bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            <span className="text-sm font-medium text-gray-700">Cuidadora en casa ahora</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Agenda */}
        <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center">
                        <Calendar className="mr-2 text-brand-500" /> Agenda de Hoy
                    </h3>
                    <span className="text-sm text-gray-400 bg-gray-100 px-2 py-1 rounded-md">14 Oct</span>
                </div>
                
                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                    {MOCK_AGENDA.map((event) => (
                        <div key={event.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            {/* Icon */}
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-50 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                {event.type === 'medication' && <Pill size={16} className="text-blue-500"/>}
                                {event.type === 'activity' && <Sun size={16} className="text-orange-500"/>}
                                {event.type === 'meal' && <User size={16} className="text-green-500"/>}
                                {event.type === 'visit' && <Activity size={16} className="text-purple-500"/>}
                            </div>
                            {/* Content */}
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                <time className="mb-1 text-xs font-bold text-gray-400 uppercase">{event.time}</time>
                                <div className="text-gray-700 font-bold">{event.title}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-brand-600 rounded-3xl p-6 shadow-lg text-white">
                <h3 className="font-bold text-lg mb-4">Acciones Rápidas</h3>
                <div className="grid grid-cols-2 gap-3">
                    <button className="bg-white/10 hover:bg-white/20 p-3 rounded-xl text-center text-sm font-medium transition-colors">
                        <Phone className="mx-auto mb-2" size={20}/>
                        Llamar Cuidador
                    </button>
                    <button className="bg-white/10 hover:bg-white/20 p-3 rounded-xl text-center text-sm font-medium transition-colors">
                        <MessageSquare className="mx-auto mb-2" size={20}/>
                        Chat Soporte
                    </button>
                </div>
            </div>
        </div>

        {/* Right Column: Stats & Incidents */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* Status Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <div className="text-gray-400 text-sm font-medium mb-1">Estado de Ánimo</div>
                    <div className="text-3xl font-bold text-gray-800">Muy Bueno</div>
                    <div className="text-green-500 text-xs mt-2 font-bold flex items-center">
                        <Activity size={12} className="mr-1"/> Estable
                    </div>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <div className="text-gray-400 text-sm font-medium mb-1">Medicación</div>
                    <div className="text-3xl font-bold text-gray-800">100%</div>
                    <div className="text-blue-500 text-xs mt-2 font-bold">Todo tomado</div>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <div className="text-gray-400 text-sm font-medium mb-1">Próxima visita</div>
                    <div className="text-2xl font-bold text-gray-800">Mañana</div>
                    <div className="text-orange-500 text-xs mt-2 font-bold">Fisioterapia</div>
                </div>
            </div>

            {/* Chart */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-80">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Evolución Semanal</h3>
                <ResponsiveContainer width="100%" height="80%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorAct" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9"/>
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}/>
                        <Area type="monotone" dataKey="mood" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorMood)" strokeWidth={3} name="Ánimo" />
                        <Area type="monotone" dataKey="activity" stroke="#f97316" fillOpacity={1} fill="url(#colorAct)" strokeWidth={3} name="Actividad" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Incidents */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <AlertTriangle className="mr-2 text-yellow-500" /> Incidencias Recientes
                </h3>
                {MOCK_INCIDENTS.length > 0 ? (
                    <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-4 flex items-start">
                        <div className="bg-yellow-100 p-2 rounded-full mr-3 text-yellow-600">
                            <AlertTriangle size={18} />
                        </div>
                        <div>
                            <p className="font-bold text-gray-800">{MOCK_INCIDENTS[0].date}</p>
                            <p className="text-gray-700">{MOCK_INCIDENTS[0].description}</p>
                        </div>
                    </div>
                ) : (
                    <p className="text-gray-500">No hay incidencias registradas esta semana.</p>
                )}
            </div>

        </div>
      </div>
    </div>
  );
};

export default FamilyDashboard;