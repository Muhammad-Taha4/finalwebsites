import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Clock, FileCheck, Building2, UserPlus, FileSignature, CheckCircle2 } from 'lucide-react';

const Credentialing: React.FC = () => {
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
                        Provider Credentialing Services
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto mb-10"
                    >
                        Get in-network in 60 days, not 6 months
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Button variant="accent" size="lg">Start Credentialing Today</Button>
                    </motion.div>
                </div>
            </section>

            {/* Timeline Guarantee */}
            <section className="py-12 bg-gray-50 border-b border-gray-100">
                <div className="container mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-3 bg-accent/10 border border-accent/20 px-6 py-4 rounded-2xl"
                    >
                        <Clock className="text-accent" size={28} />
                        <h3 className="text-xl md:text-2xl font-black text-primary">
                            We get you in-network in 60 days for federal payers and 80 days for commercial - or your money back.
                        </h3>
                    </motion.div>
                </div>
            </section>

            {/* Credentialing Process */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-black text-primary mb-12 text-center">Credentialing Process</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                step: 'Step 1',
                                title: 'Application Prep',
                                time: 'Week 1',
                                icon: FileCheck,
                                items: ['Gather all required documents', 'CAQH profile setup', 'Background verification', 'License verification']
                            },
                            {
                                step: 'Step 2',
                                title: 'Payer Enrollment',
                                time: 'Weeks 2-6',
                                icon: Building2,
                                items: ['Submit applications to all relevant payers', 'Medicare/Medicaid enrollment', 'Commercial payer enrollment', 'Follow-up and status tracking']
                            },
                            {
                                step: 'Step 3',
                                title: 'Contracting',
                                time: 'Weeks 7-8',
                                icon: FileSignature,
                                items: ['Contract negotiation', 'Fee schedule review', 'Contract signing', 'EFT/ERA setup']
                            },
                            {
                                step: 'Step 4',
                                title: 'Verification',
                                time: 'Week 9',
                                icon: CheckCircle2,
                                items: ['Credentialing verification', 'Test claims', 'Provider directory updates', 'Go-live support']
                            }
                        ].map((process, i) => (
                            <motion.div
                                key={process.step}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="h-full border-t-4 border-t-accent">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <div className="text-sm font-bold uppercase tracking-widest text-accent mb-1">{process.step}</div>
                                            <h3 className="text-xl font-black text-primary">{process.title}</h3>
                                        </div>
                                        <div className="bg-primary/5 p-2 rounded-lg text-primary">
                                            <process.icon size={24} />
                                        </div>
                                    </div>
                                    <div className="text-sm bg-gray-50 font-semibold px-3 py-1 rounded-full text-gray-600 mb-6 inline-block">
                                        {process.time}
                                    </div>
                                    <ul className="space-y-3">
                                        {process.items.map((item, j) => (
                                            <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                                                <div className="mt-1.5 w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Info Sections */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* What We Credential */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-black text-primary mb-8 flex items-center gap-3">
                                <UserPlus className="text-accent" /> What We Credential
                            </h2>
                            <ul className="grid grid-cols-1 gap-4">
                                {['New Providers', 'Practice Locations', 'Group Practices', 'Hospital Affiliations', 'Ancillary Services'].map(item => (
                                    <li key={item} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm font-bold text-primary flex items-center gap-3">
                                        <CheckCircle2 className="text-green-500" size={20} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Documents */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-black text-primary mb-8 flex items-center gap-3">
                                <FileCheck className="text-accent" /> Documents We Handle
                            </h2>
                            <ul className="grid grid-cols-2 gap-4">
                                {[
                                    'Medical licenses', 'DEA certificates', 'Board certifications', 'Malpractice insurance',
                                    'W9 forms', 'CAQH profiles', 'State licenses', 'Medicare/Medicaid'
                                ].map(item => (
                                    <li key={item} className="flex items-center gap-2 text-gray-700 bg-white p-3 rounded-lg border border-gray-100">
                                        <div className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                                        <span className="text-sm font-semibold">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Credentialing;
