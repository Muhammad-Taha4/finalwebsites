import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Activity, BookOpen, Search, ShieldCheck, Target, Calculator } from 'lucide-react';

const MedicalCoding: React.FC = () => {
    return (
        <div className="pt-24 pb-16">
            {/* Hero */}
            <section className="relative py-24 bg-primary overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-accent/20 opacity-90" />
                <div className="container mx-auto px-4 relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-black mb-6 tracking-tight"
                    >
                        Expert Medical Coding Services
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto mb-10"
                    >
                        Accurate coding that maximizes reimbursement and ensures compliance
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Button variant="accent" size="lg">Schedule Coding Audit</Button>
                    </motion.div>
                </div>
            </section>

            {/* Our Coding Team */}
            <section className="py-20 bg-gray-50 border-b border-gray-100">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl font-black text-primary mb-8 tracking-tight">Our Coding Team</h2>
                            <ul className="space-y-6 text-xl">
                                {[
                                    'AAPC Certified Professional Coders',
                                    'Specialty-specific expertise',
                                    'Ongoing education and training',
                                    'Multi-specialty experience'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                        <div className="bg-green-100 w-10 h-10 flex border-green-200 items-center justify-center shrink-0 rounded-full">
                                            <Target className="text-green-600" size={20} />
                                        </div>
                                        <span className="font-bold text-primary">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
                                    alt="Medical Coding Desk"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-8">
                                    <p className="text-white text-lg italic">"Our certified coders ensure 100% compliance with CMS guidelines and payer requirements."</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Coding Services */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-black text-primary mb-12 text-center"
                    >
                        Coding Services
                    </motion.h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                title: '1. ICD-10 Coding',
                                icon: BookOpen,
                                items: ['Accurate diagnosis coding', 'Specificity optimization', 'Documentation improvement', 'Compliance checking'],
                            },
                            {
                                title: '2. CPT/HCPCS Coding',
                                icon: Calculator,
                                items: ['Procedure coding', 'Modifier assignment', 'Bundling analysis', 'Fee schedule optimization'],
                            },
                            {
                                title: '3. Coding Audits',
                                icon: Search,
                                items: ['Compliance audits', 'Revenue opportunity identification', 'Documentation improvement', 'Risk assessment'],
                            },
                            {
                                title: '4. Specialty Coding',
                                icon: Activity,
                                items: ['Cardiology', 'Orthopedics', 'Mental Health', 'Physical Therapy', 'Primary Care', 'Surgery', 'Pain Management'],
                            }
                        ].map((service, i) => (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="h-full group hover:border-accent">
                                    <div className="bg-primary/5 text-primary p-4 rounded-xl inline-block mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                                        <service.icon size={28} />
                                    </div>
                                    <h3 className="text-xl font-black text-primary mb-4">{service.title}</h3>
                                    <ul className="space-y-3">
                                        {service.items.map((item, j) => (
                                            <li key={j} className="flex items-start gap-3 text-sm text-gray-600">
                                                <div className="mt-1 bg-accent/20 rounded-full p-0.5">
                                                    <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                                                </div>
                                                <span className="leading-snug">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { value: '99.2%', label: 'Coding Accuracy', color: 'text-green-500' },
                            { value: '45%', label: 'Reduction in Denials', color: 'text-blue-500' },
                            { value: '$50K+', label: 'Avg Revenue Recovery per Practice', color: 'text-accent' },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
                            >
                                <div className={`text-4xl lg:text-5xl font-black mb-2 ${stat.color}`}>{stat.value}</div>
                                <div className="text-sm font-bold uppercase tracking-wider text-gray-500">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MedicalCoding;
