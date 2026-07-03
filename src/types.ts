export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  color: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  deliverables: string[];
  timeline: string;
  phase: string;
}

export interface TechnologyItem {
  name: string;
  icon: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Cloud';
  description: string;
  tag: string;
}

export interface IndustryItem {
  name: string;
  description: string;
  icon: string;
  caseStudy: string;
  features: string[];
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: string;
  stat?: string;
  label?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface AppFeature {
  id: string;
  name: string;
  description: string;
  costPoints: number;
  timeDays: number;
  icon: string;
}
