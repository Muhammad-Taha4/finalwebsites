import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { CheckCircle2, TrendingUp, ShieldCheck, Clock, FileText, Activity } from 'lucide-react';

const MedicalBilling: React.FC = () => {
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
                        Comprehensive Medical Billing Services
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto mb-10"
                    >
                        Maximize revenue and minimize denials with expert billing management
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Button variant="accent" size="lg">Request Free Revenue Analysis</Button>
                    </motion.div>
                </div>
            </section>

            {/* Overview */}
            <section className="py-20 bg-gray-50 border-b border-gray-100">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-xl md:text-2xl font-medium text-gray-700 leading-relaxed"
                    >
                        Our medical billing services handle every aspect of your revenue cycle - from patient registration to final payment posting. We ensure maximum reimbursement while reducing your administrative burden.
                    </motion.p>
                </div>
            </section>

            {/* What We Handle */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-black text-primary mb-12 text-center"
                    >
                        What We Handle
                    </motion.h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: '1. Patient Registration & Eligibility',
                                icon: ShieldCheck,
                                items: ['Insurance verification before appointments', 'Eligibility checking (real-time)', 'Co-pay and deductible calculation', 'Prior authorization management'],
                            },
                            {
                                title: '2. Charge Entry & Coding',
                                icon: FileText,
                                items: ['Accurate CPT and ICD-10 coding', 'Modifier assignment', 'Documentation review', 'Compliance checking'],
                            },
                            {
                                title: '3. Claims Submission',
                                icon: Activity,
                                items: ['Electronic claims filing (99% of claims)', 'Scrubbing for errors before submission', 'Tracking and follow-up', 'Rejection management'],
                            },
                            {
                                title: '4. Payment Posting',
                                icon: CheckCircle2,
                                items: ['ERA (Electronic Remittance Advice) posting', 'Manual payment posting', 'Reconciliation', 'Deposit tracking'],
                            },
                            {
                                title: '5. Denial Management',
                                icon: TrendingUp,
                                items: ['Root cause analysis', 'Appeal writing and submission', 'Denial trend reporting', 'Process improvement'],
                            },
                            {
                                title: '6. AR Follow-Up',
                                icon: Clock,
                                items: ['Aging report management', 'Payer follow-up', 'Patient statements', 'Collection strategies'],
                            },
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
                                            <li key={j} className="flex items-start gap-3">
                                                <div className="mt-1 bg-green-100 rounded-full p-0.5">
                                                    <CheckCircle2 size={14} className="text-green-600" />
                                                </div>
                                                <span className="text-gray-600 leading-snug">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits & Pricing */}
            <section className="py-20 bg-primary text-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl font-black mb-8">Benefits</h2>
                            <ul className="space-y-6 text-xl">
                                {[
                                    'Increase collections by up to 25%',
                                    'Reduce claim denials by 40%',
                                    'Get paid 60% faster',
                                    'Free up staff time'
                                ].map((benefit, i) => (
                                    <li key={i} className="flex items-center gap-4">
                                        <TrendingUp className="text-accent" size={28} />
                                        <span className="font-bold">{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white/5 backdrop-blur-md p-10 rounded-3xl border border-white/10 text-center"
                        >
                            <h2 className="text-3xl font-black mb-6">Pricing</h2>
                            <div className="text-5xl font-black text-accent mb-4">3-7%</div>
                            <p className="text-white/80 text-lg mb-8">of collections<br /><span className="text-sm">(varies by specialty and volume)</span></p>
                            <div className="bg-white/10 inline-block px-6 py-3 rounded-full font-bold uppercase tracking-wider text-sm mb-8">
                                Transparent pricing. No hidden fees.
                            </div>
                            <Button variant="accent" className="w-full text-lg shadow-lg shadow-accent/20">Request Free Revenue Analysis</Button>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MedicalBilling;
