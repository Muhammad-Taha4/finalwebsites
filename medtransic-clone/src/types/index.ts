import { LucideIcon } from 'lucide-react';

export interface NavLink {
  label: string;
  href: string;
  dropdown?: NavLink[];
}

export interface StatCard {
  value: string;
  label: string;
  color: 'green' | 'blue' | 'orange' | 'purple';
  description?: string;
}

export interface ServiceCard {
  icon: LucideIcon;
  title: string;
  description: string;
  features?: string[];
  link?: string;
}

export interface SpecialtyCard {
  icon: LucideIcon;
  title: string;
  description: string;
  link?: string;
}

export interface ProcessStep {
  number: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

export interface EHRPartner {
  name: string;
  logo?: string;
}

export interface FooterColumn {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
}
