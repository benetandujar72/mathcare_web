import { ShieldAlert, FileCheck, BrainCircuit, Smartphone, Fingerprint, WifiOff, FileText, Search, Clock, Home, Heart, Moon, Sun, UserCheck, Shield, Award, Users, MapPin, Briefcase, HeartHandshake, Trophy, Check } from 'lucide-react';
import { SolutionItem, PricingPlan, ProcessStep, DashboardEvent, Incident, ServiceType, TrustReason, AwardType, TestimonialType, BusinessCaseStudy } from './types';

// ==========================================
// B2B (BUSINESS) DATA
// ==========================================

export const SOLUTIONS: SolutionItem[] = [
  {
    icon: Search,
    title: "Detección de Fraude",
    description: [
      "Analizamos CVs con IA y detectamos plagio y texto generado automáticamente.",
      "Escaneamos documentos y detectamos manipulaciones y títulos falsos.",
      "Calculamos un 'risk score' con todas las señales de fraude."
    ]
  },
  {
    icon: FileCheck,
    title: "Cumplimiento Normativo",
    description: [
      "Verificamos cualificaciones exigidas por la Ley de Dependencia.",
      "Comprobamos colegiación y antecedentes según la normativa española.",
      "Generamos informes listos para inspecciones y auditorías."
    ]
  },
  {
    icon: BrainCircuit,
    title: "Automatización",
    description: [
      "Cuestionarios adaptativos para comprobar que la experiencia es real.",
      "Flujos de aprobación para RRHH, dirección y cumplimiento.",
      "Integraciones con tus sistemas de RRHH y residencias."
    ]
  }
];

export const BUSINESS_CASE_STUDIES: BusinessCaseStudy[] = [
  {
    company: "Grupo Vitalia",
    metric: "-40%",
    description: "Reducción de rotación temprana gracias a la detección de perfiles fraudulentos.",
    logo: "Vitalia"
  },
  {
    company: "Sanitas Mayores",
    metric: "100%",
    description: "Auditorías de cumplimiento superadas sin incidencias con documentación automatizada.",
    logo: "Sanitas"
  },
  {
    company: "Amavir",
    metric: "x2",
    description: "Velocidad de contratación duplicada mediante integración API con su ATS.",
    logo: "Amavir"
  }
];

export const MOBILE_FEATURES = [
  { icon: Smartphone, text: "Aplicaciones nativas para iOS y Android." },
  { icon: Fingerprint, text: "Acceso con biometría y modo offline para profesionales." },
  { icon: FileText, text: "Escaneo de DNI, títulos y certificados desde el móvil, con IA." }
];

export const HOW_IT_WORKS: ProcessStep[] = [
  { number: 1, title: "Registro y Carga", description: "El candidato se registra y sube CV y documentos desde web o app móvil." },
  { number: 2, title: "Análisis Automático", description: "MatchCare analiza CV, documentos y antecedentes de manera automática." },
  { number: 3, title: "Cuestionario IA", description: "El candidato responde un cuestionario adaptado a lo que afirma en su CV." },
  { number: 4, title: "Informe de Riesgo", description: "Generamos un informe con risk score, banderas rojas y recomendación." },
  { number: 5, title: "Decisión", description: "La clínica aprueba o rechaza con toda la información en un dashboard." }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter",
    target: "Para clínicas pequeñas",
    price: "Consultar",
    features: [
      "Screening de CV automático",
      "Verificación documental básica",
      "Hasta 5 procesos activos",
      "Sin permanencia"
    ],
    cta: "Empezar Gratis"
  },
  {
    name: "Professional",
    target: "Cadenas y redes de residencias",
    price: "Recomendado",
    highlight: true,
    features: [
      "Detección de fraude avanzada",
      "Cuestionarios adaptativos IA",
      "Reports de cumplimiento legal",
      "Soporte prioritario"
    ],
    cta: "Solicitar Demo"
  },
  {
    name: "Enterprise",
    target: "Grandes grupos y administración",
    price: "A medida",
    features: [
      "Todo lo incluido en Professional",
      "Solución White Label (Marca blanca)",
      "Integraciones API a medida",
      "Gestor de cuenta dedicado"
    ],
    cta: "Contactar Ventas"
  }
];

// ==========================================
// B2C (FAMILY) DATA
// ==========================================

export const FAMILY_SERVICES: ServiceType[] = [
  // Internal Care
  {
    icon: Clock,
    title: "Servicio 24/7",
    description: "Atención continuada en el hogar con un cuidador experimentado que atenderá a tu familiar.",
    color: "bg-white",
    category: "internal"
  },
  {
    icon: Home,
    title: "Servicio cuidado entre semana",
    description: "Cuidados en el propio domicilio entre lunes a viernes para que tu familiar sea atendido.",
    color: "bg-white",
    category: "internal"
  },
  {
    icon: Heart,
    title: "Servicio cuidado fin de semana",
    description: "Cuidado domiciliario para tu familiar de viernes a domingo para tu tranquilidad.",
    color: "bg-white",
    category: "internal"
  },
  // External Care
  {
    icon: Sun,
    title: "Servicio de jornada completa",
    description: "Atención en el hogar durante 8 horas al día de lunes a viernes, adaptada a tus necesidades.",
    color: "bg-white",
    category: "external"
  },
  {
    icon: Clock,
    title: "Servicio de media jornada",
    description: "Ayuda durante unas horas al día para tu ser querido mayor, y cuente con ayuda en ciertos momentos.",
    color: "bg-white",
    category: "external"
  },
  {
    icon: Moon,
    title: "Servicio de jornada nocturna",
    description: "Cuidado durante las noches en el domicilio que garantiza tu tranquilidad y seguridad.",
    color: "bg-white",
    category: "external"
  }
];

// Replicating the "Why Trust Us" section icons from the image
export const TRUST_REASONS: TrustReason[] = [
  {
    icon: Trophy,
    title: "Más de 8 años en el sector",
    description: "Experiencia consolidada en el sector de los cuidados."
  },
  {
    icon: MapPin,
    title: "Servicios en todas las provincias",
    description: "Cobertura nacional en toda España."
  },
  {
    icon: Briefcase,
    title: "+240.000 cuidadoras",
    description: "En nuestra bolsa de trabajo verificada."
  },
  {
    icon: HeartHandshake,
    title: "+85.000 familias",
    description: "Atendidas en todo el país con satisfacción."
  }
];

export const FAMILY_TESTIMONIALS: TestimonialType[] = [
  {
    id: 1,
    name: "Antonia",
    role: "Hija de usuario",
    text: "Ha sido una relación muy satisfactoria. La cuidadora ha tenido un trato exquisito con mi madre, siendo un apoyo fundamental.",
    rating: 5
  },
  {
    id: 2,
    name: "Adolfo",
    role: "Familiar",
    text: "Todo ha salido muy bien en la contratación. Refiero los servicios de MatchCare por su atención comercial desde el primer día.",
    rating: 5
  },
  {
    id: 3,
    name: "María José",
    role: "Hija",
    text: "Gracias a todo el equipo por encontrar a Laura. Mi padre está encantado y nosotros muy tranquilos.",
    rating: 5
  },
  {
    id: 4,
    name: "Carmen",
    role: "Hija",
    text: "La tranquilidad que tenemos ahora no tiene precio. El proceso fue rápido y transparente, la cuidadora es un encanto.",
    rating: 5
  },
  {
    id: 5,
    name: "Manuel",
    role: "Esposo",
    text: "Mi mujer está muy bien atendida. La cuidadora es muy profesional y cariñosa. Recomiendo MatchCare sin dudar.",
    rating: 5
  },
  {
    id: 6,
    name: "Lucía",
    role: "Nieta",
    text: "Increíble servicio. Nos ayudaron con todo el papeleo de la ley de dependencia también. Muy agradecidos.",
    rating: 4
  },
  {
    id: 7,
    name: "Roberto",
    role: "Hijo",
    text: "Después de malas experiencias con otras agencias, MatchCare ha sido un alivio total. Profesionales de verdad.",
    rating: 5
  },
  {
    id: 8,
    name: "Elena",
    role: "Hija",
    text: "Muy recomendables. Rapidez en la gestión y personal muy cualificado. Mi madre está feliz.",
    rating: 5
  },
  {
    id: 9,
    name: "Pablo",
    role: "Sobrino",
    text: "Atención al cliente de 10. Resolvieron nuestras dudas al instante y la cuidadora se adaptó desde el primer día.",
    rating: 5
  }
];

export const AWARDS: AwardType[] = [
  { title: "Premio Calidad Asistencial", organization: "La Razón", year: "2023" },
  { title: "Premio Europeo a la Innovación", organization: "AEITI", year: "2024" },
  { title: "Empresa Referente", organization: "Sector Sociosanitario", year: "2024" },
  { title: "Premio Emprendimiento Social", organization: "Ayuntamiento", year: "2024" }
];

// ==========================================
// SHARED / MOCK DATA
// ==========================================

export const MOCK_AGENDA: DashboardEvent[] = [
  { id: 1, time: '09:00', title: 'Aseo e Higiene', type: 'activity' },
  { id: 2, time: '10:30', title: 'Medicación Mañana', type: 'medication' },
  { id: 3, time: '13:30', title: 'Comida', type: 'meal' },
];

export const MOCK_INCIDENTS: Incident[] = [
  { id: 1, date: 'Hoy', severity: 'low', description: 'Leve mareo al levantarse' },
];