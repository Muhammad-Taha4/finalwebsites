import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { CheckCircle2 } from 'lucide-react';

const specialtyData: Record<string, any> = {
    'cardiology': {
        title: 'Cardiology Medical Billing Services',
        sub: 'Specialized billing expertise for cardiology practices',
        desc: 'Cardiology billing requires expertise in complex procedures, modifier usage, and payer-specific requirements. Our certified coders understand cardiology workflows and maximize your reimbursement.',
        procedures: ['Cardiac catheterizations', 'Echocardiograms', 'Stress tests', 'Pacemaker implants', 'Ablations', 'Office visits and consultations'],
        challenges: ['Multiple procedure discounts', 'Global period management', 'Modifier 26/TC split billing', 'Professional vs. technical components', 'Hospital vs. office billing'],
        results: ['30% reduction in denials', '$150K average revenue increase', '98% clean claim rate'],
        testimonial: { quote: "Cure Bridge increased our cardiology practice collections by 28% in the first year.", author: "Dr. James Miller, NYC Cardiology" }
    },
    'urgent-care': {
        title: 'Urgent Care Medical Billing Services',
        sub: 'Specialized billing expertise for urgent care practices',
        desc: 'Urgent care billing requires fast, accurate coding for high-volume settings. Our certified coders understand urgent care workflows to maximize rapid reimbursement.',
        procedures: ['Laceration repairs', 'X-rays & imaging', 'Rapid testing & labs', 'Incision & drainage', 'Splinting & casting', 'Office visits and consultations'],
        challenges: ['High patient volumes', 'S-code billing rules', 'Modifier 25 rules', 'New vs. established patient codes', 'Walk-in credentialing issues'],
        results: ['40% reduction in AR days', '$120K average revenue increase', '99% clean claim rate'],
        testimonial: { quote: "Cure Bridge increased our urgent care collections by 32% in 6 months. Best decision we made.", author: "Dr. Lisa Martinez, Urgent Care" }
    },
    'family-medicine': {
        title: 'Family Medicine Medical Billing Services',
        sub: 'Specialized billing expertise for family medicine practices',
        desc: 'Family medicine billing spans a huge variety of services from wellness visits to minor surgeries. Our team captures every nuance.',
        procedures: ['Annual wellness visits', 'Chronic care management', 'Preventative screenings', 'Vaccinations & immunizations', 'Minor dermatological procedures', 'E&M coding'],
        challenges: ['Preventative vs. problem-oriented visits', 'Modifier 25 usage', 'Vaccine administration codes', 'Transition of care management', 'Capitation vs. fee-for-service'],
        results: ['25% increase in preventative revenue', '30% reduction in denials', '98% clean claim rate'],
        testimonial: { quote: "Our family practice has never been more financially healthy since partnering with Cure Bridge.", author: "Dr. Sarah Johnson, Family Medicine" }
    },
    // Adding generic fallbacks for the rest:
    'speech-therapy': { title: 'Speech Therapy Medical Billing', sub: 'Specialized billing for speech therapy practices', desc: 'Expert speech therapy billing services.', procedures: ['Assessments', 'Therapy sessions'], challenges: ['Authorizations', 'Modifier GN'], results: ['Fast payments', 'Fewer denials'], testimonial: { quote: "Excellent service.", author: "Therapist" } },
    'mental-health': { title: 'Mental Health Medical Billing', sub: 'Specialized billing for behavioral health', desc: 'Expert mental health billing services.', procedures: ['Therapy', 'Psychiatric evals'], challenges: ['Pre-auths', 'Time-based coding'], results: ['Fast payments', 'Fewer denials'], testimonial: { quote: "Excellent service.", author: "Psychiatrist" } },
    'physical-therapy': { title: 'Physical Therapy Medical Billing', sub: 'Specialized billing for physical therapy practices', desc: 'Expert PT billing services.', procedures: ['Evaluations', 'Therapeutic exercise'], challenges: ['8-minute rule', 'Modifier GP'], results: ['Fast payments', 'Fewer denials'], testimonial: { quote: "Excellent service.", author: "PT Owner" } },
    'plastic-surgery': { title: 'Plastic Surgery Medical Billing', sub: 'Specialized billing for plastic surgery practices', desc: 'Expert plastic surgery billing services.', procedures: ['Reconstructive', 'Cosmetic'], challenges: ['Medically necessary proof', 'Prior auths'], results: ['Fast payments', 'Fewer denials'], testimonial: { quote: "Excellent service.", author: "Surgeon" } },
    'internal-medicine': { title: 'Internal Medicine Medical Billing', sub: 'Specialized billing for internal medicine', desc: 'Expert internal medicine billing services.', procedures: ['Complex visits', 'Chronic care'], challenges: ['Complex coding', 'Modifier 25'], results: ['Fast payments', 'Fewer denials'], testimonial: { quote: "Excellent service.", author: "Physician" } },
};

const SpecialtyPage: React.FC = () => {
    const { id = '' } = useParams<{ id: string }>();
    const specialty = specialtyData[id] || {
        title: 'Specialty Medical Billing',
        sub: 'Expert billing for your specialty',
        desc: 'We provide comprehensive billing services tailored to your specific healthcare specialty.',
        procedures: ['Office visits', 'Consultations', 'Procedures'],
        challenges: ['Complex coding', 'Denial management', 'Prior authorizations'],
        results: ['Increased revenue', 'Reduced denials', 'Faster payments'],
        testimonial: { quote: "Cure Bridge changed our practice completely.", author: "Satisfied Client" }
    };

    return (
        <div className="pt-24 pb-16">
            <section className="relative py-24 bg-primary overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-accent/20 opacity-90" />
                <div className="container mx-auto px-4 relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-black mb-6 tracking-tight"
                    >
                        {specialty.title}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto mb-10"
                    >
                        {specialty.sub}
                    </motion.p>
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                        <Button variant="accent" size="lg">Request {id.replace('-', ' ')} Billing Analysis</Button>
                    </motion.div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-4xl">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-3xl font-black text-primary mb-6">Overview</h2>
                        <p className="text-xl text-gray-700 leading-relaxed mb-16">{specialty.desc}</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <h3 className="text-2xl font-black text-primary mb-6">Common Procedures We Bill</h3>
                            <ul className="space-y-4">
                                {specialty.procedures.map((item: string, i: number) => (
                                    <li key={i} className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                        <CheckCircle2 size={20} className="text-accent shrink-0 mt-0.5" />
                                        <span className="font-semibold text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <h3 className="text-2xl font-black text-primary mb-6">Specialty-Specific Challenges</h3>
                            <ul className="space-y-4">
                                {specialty.challenges.map((item: string, i: number) => (
                                    <li key={i} className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                        <div className="bg-red-100 p-1 rounded-full"><div className="w-2 h-2 bg-red-500 rounded-full" /></div>
                                        <span className="font-semibold text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <h3 className="text-2xl font-black text-primary mb-6">Our Results</h3>
                            <ul className="space-y-4">
                                {specialty.results.map((item: string, i: number) => (
                                    <li key={i} className="flex items-center gap-3 bg-green-50 p-4 rounded-xl border border-green-100 font-bold text-primary">
                                        <CheckCircle2 size={24} className="text-green-500 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-primary text-white p-8 rounded-2xl shadow-xl flex flex-col justify-center">
                            <h3 className="text-xl font-black mb-4">Common Payers</h3>
                            <p className="text-gray-300 font-medium leading-relaxed">Medicare • Medical • Blue Cross Blue Shield • United Healthcare • Aetna • Cigna</p>
                        </motion.div>
                    </div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-gray-50 p-10 rounded-3xl border border-gray-200 text-center relative mt-20">
                        <div className="text-6xl text-accent absolute -top-8 left-1/2 -translate-x-1/2">"</div>
                        <p className="text-xl md:text-2xl font-bold text-gray-700 mb-6 italic pt-4">
                            {specialty.testimonial.quote}
                        </p>
                        <p className="font-black text-primary">— {specialty.testimonial.author}</p>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default SpecialtyPage;
