export interface Director {
  name: string;
  role: string;
  badge: string;
  description: string;
  iconType: 'leadership' | 'strategy' | 'execution' | 'growth';
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  deliverables: string[];
  tag: string;
  iconName: string;
  accentColor: string;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
  slug?: string;
}

export interface PortfolioItem {
  id: string;
  category: 'Branding' | 'Commercial Shoot' | 'UI/UX Design' | 'Video & Animation' | 'Social Media' | 'Real Estate' | 'Personal Brand';
  title: string;
  clientType: string;
  description: string;
  impactMetrics: string;
  tags: string[];
  gradient: string;
  aspect: string;
  imageUrl: string;
  colorPalette?: string[];
  techSpec?: string;
  gallery?: string[];
  clientName?: string;
  duration?: string;
  scope?: string[];
}

export interface PricingPlan {
  id: string;
  tier: 'STARTER' | 'PRO' | 'ELITE';
  targetAudience: string;
  priceInr: string;
  originalPriceInr?: string;
  priceUsd: string;
  savingsBadge?: string;
  trustBadge: string;
  highlight?: boolean;
  badge?: string;
  features: string[];
  deliverablesSummary: string;
  turnaroundTime: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  businessName: string;
  location: string;
  avatarUrl: string;
  rating: number;
  serviceCategory: string;
  reviewText: string;
  verified: boolean;
  metric?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Website' | 'Pricing' | 'Agra Office' | 'Support';
}

export interface BookingFormData {
  name: string;
  businessName: string;
  whatsappNumber: string;
  email: string;
  service: string;
  projectBudget: string;
  projectDetails: string;
  preferredContact: 'WhatsApp' | 'Phone Call' | 'Email';
}
