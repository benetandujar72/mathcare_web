import React, { useState } from 'react';
import { Check, ChevronRight, ChevronLeft, Calendar, User, Clock, MessageSquare, ShieldCheck } from 'lucide-react';
import { ViewState } from '../../types';

interface FormProps {
    setView: (view: ViewState) => void;
}

const RequestHelpForm: React.FC<FormProps> = ({ setView }) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceType: '',
    schedule: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const totalSteps = 3;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (step < totalSteps - 1) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-12 animate-in zoom-in-95 duration-500">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
            <Check size={48} strokeWidth={3} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">¡Solicitud Recibida!</h2>
        <p className="text-xl text-gray-600 max-w-lg mx-auto mb-8">
            Gracias, {formData.name}. Hemos recibido tu solicitud. Una coordinadora social se pondrá en contacto contigo en menos de 2 horas.
        </p>
        <div className="flex gap-4">
            <button 
                onClick={() => setView('landing')}
                className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors"
            >
                Volver al Inicio
            </button>
            <button 
                onClick={() => setView('dashboard')}
                className="px-6 py-3 bg-brand-600 text-white font-semibold rounded-xl hover:bg-brand-700 transition-colors"
            >
                Ir a Mi Panel (Demo)
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">Cuéntanos qué necesitas</h2>
        <p className="text-center text-gray-500">Te ayudaremos a encontrar al cuidador ideal en 3 sencillos pasos.</p>
      </div>

      {/* Progress Bar */}
      <div className="relative mb-12">
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-brand-500 transition-all duration-500 ease-out"
            style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-sm font-medium text-gray-500">
            <span className={step >= 0 ? 'text-brand-600' : ''}>1. Datos Básicos</span>
            <span className={step >= 1 ? 'text-brand-600' : ''}>2. Servicio</span>
            <span className={step >= 2 ? 'text-brand-600' : ''}>3. Detalles</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 min-h-[400px] flex flex-col justify-between">
        
        {/* Step 1: Contact Info */}
        {step === 0 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <User className="mr-3 text-brand-500" /> 
                ¿Quién solicita la ayuda?
            </h3>
            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo</label>
                    <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border-gray-300 border focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all text-lg"
                        placeholder="Ej: María Rodríguez"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono de contacto</label>
                    <input 
                        required
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border-gray-300 border focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all text-lg"
                        placeholder="Ej: 600 123 456"
                    />
                    <p className="text-xs text-gray-500 mt-2 flex items-center">
                        <ShieldCheck size={14} className="mr-1 text-green-500"/>
                        Tus datos están protegidos. No enviaremos SPAM.
                    </p>
                </div>
            </div>
          </div>
        )}

        {/* Step 2: Service Type */}
        {step === 1 && (
             <div className="animate-in fade-in slide-in-from-right-4 duration-300">
             <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                 <User className="mr-3 text-brand-500" /> 
                 ¿Qué tipo de ayuda buscas?
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Cuidados Diarios', 'Acompañamiento', 'Noches', 'Interna', 'Por horas', 'Trámites'].map((option) => (
                    <label 
                        key={option}
                        className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${formData.serviceType === option ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold' : 'border-gray-100 hover:border-brand-200 text-gray-600'}`}
                    >
                        <input 
                            type="radio" 
                            name="serviceType" 
                            value={option}
                            checked={formData.serviceType === option}
                            onChange={handleChange}
                            className="mr-3 w-5 h-5 text-brand-600 focus:ring-brand-500"
                        />
                        {option}
                    </label>
                ))}
             </div>
           </div>
        )}

        {/* Step 3: Details */}
        {step === 2 && (
             <div className="animate-in fade-in slide-in-from-right-4 duration-300">
             <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                 <Calendar className="mr-3 text-brand-500" /> 
                 ¿Cuándo necesitas la ayuda?
             </h3>
             <div className="space-y-6">
                 <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">Horario preferido</label>
                     <div className="relative">
                        <Clock className="absolute left-4 top-3.5 text-gray-400" size={20}/>
                        <input 
                            required
                            type="text" 
                            name="schedule"
                            value={formData.schedule}
                            onChange={handleChange}
                            className="w-full pl-12 pr-4 py-3 rounded-xl border-gray-300 border focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all text-lg"
                            placeholder="Ej: Lunes a Viernes, mañanas"
                        />
                     </div>
                 </div>
                 <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">Observaciones o necesidades especiales</label>
                     <div className="relative">
                         <MessageSquare className="absolute left-4 top-3.5 text-gray-400" size={20}/>
                        <textarea 
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            rows={3}
                            className="w-full pl-12 pr-4 py-3 rounded-xl border-gray-300 border focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all text-lg resize-none"
                            placeholder="Ej: Mi padre tiene movilidad reducida..."
                        />
                     </div>
                 </div>
             </div>
           </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-10 pt-6 border-t border-gray-100">
            {step > 0 ? (
                <button 
                    type="button" 
                    onClick={handlePrev}
                    className="flex items-center text-gray-600 font-medium hover:text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    <ChevronLeft size={20} className="mr-1" /> Atrás
                </button>
            ) : (
                <div></div> // Spacer
            )}

            {step < totalSteps - 1 ? (
                <button 
                    type="button" 
                    onClick={handleNext}
                    disabled={step === 0 && !formData.name} // Simple validation for step 1
                    className="flex items-center bg-brand-600 text-white px-8 py-3 rounded-xl font-bold shadow-md hover:bg-brand-700 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Siguiente <ChevronRight size={20} className="ml-1" />
                </button>
            ) : (
                <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center bg-warm-500 text-white px-8 py-3 rounded-xl font-bold shadow-md hover:bg-warm-600 hover:shadow-lg transition-all disabled:opacity-70"
                >
                    {isSubmitting ? 'Enviando...' : 'Solicitar Ayuda'}
                    {!isSubmitting && <Check size={20} className="ml-2" />}
                </button>
            )}
        </div>

      </form>
    </div>
  );
};

export default RequestHelpForm;