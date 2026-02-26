import {
  Calculator,
  MessageSquare,
  Shield,
  Lock,
  Search,
  TrendingUp,
  ClipboardCheck,
  FileText,
  Rocket,
  Heart,
  Scissors,
  Users,
  MessageCircle,
  Brain,
  Activity,
  Zap,
  Stethoscope,
  Pill,
  Baby,
  Eye,
} from 'lucide-react';
import type { NavLink, StatCard, ServiceCard, SpecialtyCard, ProcessStep, BlogPost, EHRPartner, FooterColumn } from '../types';

// Images from Unsplash
export const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80',
  blog: {
    article1: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80',
    article2: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&q=80',
    article3: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&q=80',
  },
  mips: 'https://images.unsplash.com/photo-1554224311-beee460201b4?w=600&q=80',
};

// Navigation Links
export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '#',
    dropdown: [
      { label: 'About Us', href: '#' },
      { label: 'Our Team', href: '#' },
      { label: 'Careers', href: '#' },
    ],
  },
  {
    label: 'Services',
    href: '#',
    dropdown: [
      { label: 'Medical Billing & RCM', href: '#' },
      { label: 'Medical Coding', href: '#' },
      { label: 'Provider Credentialing', href: '#' },
      { label: 'Revenue Cycle Management', href: '#' },
    ],
  },
  {
    label: 'RCM Technologies',
    href: '#',
    dropdown: [
      { label: 'AI-Powered Analytics', href: '#' },
      { label: 'Automated Workflows', href: '#' },
    ],
  },
  {
    label: 'Specialties',
    href: '#',
    dropdown: [
      { label: 'Urgent Care', href: '#' },
      { label: 'Cardiology', href: '#' },
      { label: 'Mental Health', href: '#' },
    ],
  },
  {
    label: 'Resources',
    href: '#',
    dropdown: [
      { label: 'Blog', href: '#' },
      { label: 'Case Studies', href: '#' },
      { label: 'FAQ', href: '#' },
    ],
  },
  {
    label: 'Locations',
    href: '#',
  },
  { label: 'Pricing', href: '#' },
  { label: 'Contact', href: '#contact' },
];

// Stats Cards
export const STATS: StatCard[] = [
  {
    value: '98%',
    label: 'Net Plan Receivable',
    color: 'green',
    description: 'First Pass Resolution',
  },
  {
    value: '45%',
    label: 'Incredible Resolution',
    color: 'blue',
    description: 'Claim Acceptance Rate',
  },
  {
    value: '30 Days',
    label: 'Patient Collection',
    color: 'orange',
    description: 'Average Turnaround',
  },
  {
    value: '25%',
    label: 'Revenue Increase',
    color: 'green',
    description: 'Average for Clients',
  },
];

// Service Cards
export const SERVICES: ServiceCard[] = [
  {
    icon: Calculator,
    title: 'Medical Billing & RCM',
    description: 'Comprehensive revenue cycle management and billing services tailored to your practice specifications.',
    features: ['Claims Submission', 'Payment Posting', 'AR Management', 'Denial Mgmt'],
  },
  {
    icon: MessageSquare,
    title: 'Medical Coding & Denials',
    description: 'Expert coding services and proactive denial management to maximize your revenue.',
    features: ['ICD-10 Coding', 'CPT Coding', 'Audit Support', 'Appeal Management'],
  },
  {
    icon: Shield,
    title: 'Provider Credentialing',
    description: 'Streamlined credentialing services to get you in-network faster.',
    features: ['CAQH Profile', 'Payer Enrollment', 'Re-credentialing', 'Verification'],
  },
];

// Specialties
export const SPECIALTIES: SpecialtyCard[] = [
  {
    icon: Stethoscope,
    title: 'Urgent Care',
    description: 'Specialized billing services for urgent care facilities and walk-in clinics.',
  },
  {
    icon: Scissors,
    title: 'Plastic Surgery',
    description: 'Expert billing for cosmetic and reconstructive surgery procedures.',
  },
  {
    icon: Heart,
    title: 'Family Medicine',
    description: 'Comprehensive billing for primary care and family medicine practices.',
  },
  {
    icon: MessageCircle,
    title: 'Speech Therapy',
    description: 'Tailored billing for speech-language pathology and audiology services.',
  },
  {
    icon: Brain,
    title: 'Mental Health',
    description: 'Specialized billing for behavioral health and psychiatric services.',
  },
  {
    icon: Activity,
    title: 'Cardiology',
    description: 'Expert billing for cardiology and cardiovascular procedures.',
  },
  {
    icon: Zap,
    title: 'Physical Therapy',
    description: 'Optimized billing for PT, OT, and rehabilitation services.',
  },
  {
    icon: Pill,
    title: 'Internal Medicine',
    description: 'Comprehensive billing for internal medicine practices.',
  },
];

// Process Steps
export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    icon: ClipboardCheck,
    title: 'Free Practice Assessment',
    description: 'We analyze your current revenue cycle to identify opportunities for improvement.',
  },
  {
    number: 2,
    icon: FileText,
    title: 'Advance Credentialing',
    description: 'Our team handles all credentialing and payer enrollment processes.',
  },
  {
    number: 3,
    icon: Rocket,
    title: 'Go Live',
    description: 'Seamless transition with minimal disruption to your practice workflow.',
  },
  {
    number: 4,
    icon: TrendingUp,
    title: 'Improve Growth',
    description: 'Ongoing optimization and support to maximize your revenue potential.',
  },
];

// Blog Posts
export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Billing Strategies for Orthopedic, ENT, Cardiology, Oncology Practices',
    excerpt: 'Discover best practices for specialty-specific billing and revenue cycle management.',
    image: IMAGES.blog.article1,
    date: 'Feb 15, 2024',
    category: 'Medical Billing',
  },
  {
    id: '2',
    title: 'MIPS Conversion Strategies for Healthcare Providers',
    excerpt: 'Navigate MIPS reporting requirements and maximize your quality payment incentives.',
    image: IMAGES.blog.article2,
    date: 'Feb 10, 2024',
    category: 'Compliance',
  },
  {
    id: '3',
    title: 'Credentialing Process: What Every Practice Should Know',
    excerpt: 'Learn about the credentialing lifecycle and how to expedite payer enrollment.',
    image: IMAGES.blog.article3,
    date: 'Feb 5, 2024',
    category: 'Credentialing',
  },
];

// EHR Partners
export const EHR_PARTNERS: EHRPartner[] = [
  { name: 'Medisoft' },
  { name: 'AdvancedMD' },
  { name: 'Epic' },
];

// Footer Columns
export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Services',
    links: [
      { label: 'Direct Billing', href: '#' },
      { label: 'Strategic Analytics', href: '#' },
      { label: 'Medical Coding', href: '#' },
      { label: 'Provider Credentialing', href: '#' },
      { label: 'Revenue Cycle Management', href: '#' },
      { label: 'Practice Audit', href: '#' },
      { label: 'Prior Authorization', href: '#' },
      { label: 'Compliance Auditing', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'CEO Message', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: 'Billing Glossary', href: '#' },
      { label: 'Blog Articles', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Medisoft Bundles', href: '#' },
      { label: 'Billing Glossary', href: '#' },
      { label: 'Downloads', href: '#' },
      { label: 'Free Webinars', href: '#' },
      { label: 'Case Studies', href: '#' },
    ],
  },
  {
    title: 'Compliance',
    links: [
      { label: 'HIPAA Compliant', href: '#' },
      { label: 'AAPC Certified', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  },
];
