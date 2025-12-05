import { LucideIcon } from 'lucide-react';

export type UserType = 'family' | 'business';
export type ViewState = 'landing' | 'form' | 'dashboard';

// --- Shared / B2B Types ---

export interface SolutionItem {
  icon: LucideIcon;
  title: string;
  description: string[];
}

export interface BusinessCaseStudy {
  company: string;
  metric: string;
  description: string;
  logo: string;
}

export interface PricingPlan {
  name: string;
  target: string;
  price: string;
  features: string[];
  highlight?: boolean;
  cta: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

// --- B2C (Family) Types ---

export interface ServiceType {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  category: 'internal' | 'external';
}

export interface TrustReason {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface AwardType {
  title: string;
  organization: string;
  year: string;
}

export interface TestimonialType {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
}

// --- Dashboard Types ---

export interface DashboardEvent {
  id: number;
  time: string;
  title: string;
  type: 'medication' | 'activity' | 'visit' | 'meal';
}

export interface Incident {
  id: number;
  date: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
}

export interface AccessSettings {
  largeText: boolean;
  highContrast: boolean;
}