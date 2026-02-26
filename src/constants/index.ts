import { NavLink, Stat, Service, Step, Specialty, BlogPost, Partner } from '../types';

export const NAV_LINKS: NavLink[] = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    {
        label: 'Services',
        href: '#',
        dropdown: [
            { label: 'Medical Billing', href: '/services/medical-billing' },
            { label: 'Medical Coding', href: '/services/medical-coding' },
            { label: 'Credentialing', href: '/services/credentialing' },
        ],
    },
    {
        label: 'Specialties',
        href: '#',
        dropdown: [
            { label: 'Cardiology', href: '/specialties/cardiology' },
            { label: 'Urgent Care', href: '/specialties/urgent-care' },
            { label: 'Family Medicine', href: '/specialties/family-medicine' },
            { label: 'Speech Therapy', href: '/specialties/speech-therapy' },
            { label: 'Mental Health', href: '/specialties/mental-health' },
            { label: 'Physical Therapy', href: '/specialties/physical-therapy' },
            { label: 'Plastic Surgery', href: '/specialties/plastic-surgery' },
            { label: 'Internal Medicine', href: '/specialties/internal-medicine' },
        ],
    },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Resources', href: '/resources' },
    { label: 'Contact', href: '/contact' },
];

export const STATS: Stat[] = [
    { value: '98%', label: 'Net Plan Receivable', color: 'text-green-500' },
    { value: '45%', label: 'Incredible Resolution', color: 'text-blue-500' },
    { value: '30 Days', label: 'Patient Collection', color: 'text-orange-500' },
    { value: '25%', label: 'Revenue Increase', color: 'text-green-500' },
];

export const SERVICES: Service[] = [
    {
        title: 'Medical Billing & RCM',
        description: 'Optimize your revenue cycle with our expert billing solutions.',
        icon: 'Calculator',
        features: ['Claims Management', 'Payment Posting', 'AR Follow-up'],
    },
    {
        title: 'Medical Coding & Denials',
        description: 'Accurate coding to minimize denials and maximize reimbursement.',
        icon: 'MessageSquare',
        features: ['Audit Services', 'Denial Analysis', 'Compliance Tracking'],
    },
    {
        title: 'Provider Credentialing',
        description: 'Get in-network faster with our streamlining credentialing process.',
        icon: 'Shield',
        features: ['Enrolment Support', 'CAQH Setup', 'License Tracking'],
    },
];

export const STEPS: Step[] = [
    { number: 1, title: 'Free Practice Assessment', description: 'We analyze your current revenue cycle and identify areas for improvement.' },
    { number: 2, title: 'Advance Credentialing', description: 'Our team handles all the paperwork to get you in-network quickly.' },
    { number: 3, title: 'Go Live', description: 'Seamless transition to our advanced billing and RCM systems.' },
    { number: 4, title: 'Improve Growth', description: 'Monitor your practice growth with real-time analytics and reporting.' },
];

export const SPECIALTIES: Specialty[] = [
    { title: 'Urgent Care', icon: 'Clock', description: 'Fast-paced billing for immediate care facilities.' },
    { title: 'Plastic Surgery', icon: 'Stethoscope', description: 'Specialized coding for cosmetic and reconstructive procedures.' },
    { title: 'Family Medicine', icon: 'Users', description: 'Comprehensive RCM for general practice.' },
    { title: 'Speech Therapy', icon: 'Mic', description: 'Accurate billing for therapy services.' },
    { title: 'Mental Health', icon: 'Heart', description: 'Confidential and efficient billing for behavioral health.' },
    { title: 'Cardiology', icon: 'Activity', description: 'Complex coding for cardiovascular services.' },
    { title: 'Physical Therapy', icon: 'Dumbbell', description: 'Streamlined RCM for rehabilitative care.' },
    { title: 'Internal Medicine', icon: 'ClipboardList', description: 'Detailed billing for internal medicine specialists.' },
];

export const PARTNERS: Partner[] = [
    { name: 'Medisoft', logo: 'https://placehold.co/200x80?text=Medisoft' },
    { name: 'AdvancedMD', logo: 'https://placehold.co/200x80?text=AdvancedMD' },
    { name: 'Epic', logo: 'https://placehold.co/200x80?text=Epic' },
];

export const BLOG_POSTS: BlogPost[] = [
    {
        title: 'Maximizing RCM Efficiency in 2024',
        slug: 'maximizing-rcm-efficiency-2024',
        excerpt: 'Learn the top strategies to improve your practice revenue cycle.',
        date: 'Feb 15, 2024',
        category: 'Billing',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80',
    },
    {
        title: 'The Impact of AI on Medical Coding',
        slug: 'impact-of-ai-medical-coding',
        excerpt: 'How artificial intelligence is changing the landscape of medical coding.',
        date: 'Feb 10, 2024',
        category: 'Technology',
        image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&q=80',
    },
    {
        title: 'Credentialing Best Practices for New Providers',
        slug: 'credentialing-best-practices-2024',
        excerpt: 'Avoid common pitfalls when starting your new practice credentialing.',
        date: 'Feb 05, 2024',
        category: 'Credentialing',
        image: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=600&q=80',
    },
];
