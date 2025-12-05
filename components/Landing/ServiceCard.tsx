import React from 'react';
import { ServiceType } from '../../types';

interface ServiceCardProps {
  service: ServiceType;
  onClick: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
  const Icon = service.icon;

  return (
    <div 
      className="group bg-white rounded-xl p-8 shadow-sm hover:shadow-xl border border-rose-100 hover:border-rose-300 transition-all duration-300 cursor-pointer flex flex-col items-center text-center h-full transform hover:-translate-y-1 relative overflow-hidden"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`Ver detalles de ${service.title}`}
    >
      <div className="mb-6 text-slate-800">
        {/* Specific icon styling closer to the wireframe/images */}
        <Icon size={48} strokeWidth={1.5} className="text-slate-700 group-hover:text-rose-500 transition-colors" />
      </div>
      
      <h3 className="text-lg font-bold text-rose-500 mb-4 h-12 flex items-center justify-center leading-tight px-2">
        {service.title}
      </h3>
      
      <p className="text-slate-500 text-sm mb-8 leading-relaxed flex-grow px-2">
        {service.description}
      </p>
      
      <button className="bg-rose-500 text-white font-bold text-xs py-3 px-8 rounded-full uppercase tracking-wider shadow-md hover:bg-rose-600 transition-colors">
        Ver más
      </button>
    </div>
  );
};

export default ServiceCard;