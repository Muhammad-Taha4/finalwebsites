import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { CheckCircle2, XCircle } from 'lucide-react';

const Pricing: React.FC = () => {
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
                        Transparent Pricing for Medical Billing
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto"
                    >
                        No hidden fees. No setup costs. Pay only for results.
                    </motion.p>
                </div>
            </section>

            {/* Pricing Tiers */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Starter */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full p-8 border-t-8 border-t-gray-300">
                                <h3 className="text-xl font-black text-gray-600 mb-2">TIER 1: STARTER</h3>
                                <p className="text-gray-500 mb-6 text-sm">Best for: Solo practitioners or small practices (1-2 providers)</p>
                                <div className="text-4xl font-black text-primary mb-2">6-7%</div>
                                <p className="text-gray-500 font-bold mb-8 uppercase text-xs tracking-wider">of collections</p>
                                <ul className="space-y-4 mb-8">
                                    {['Full-service medical billing', 'Claims management', 'Payment posting', 'Basic reporting', 'Email support', 'Monthly performance calls'].map((item, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                            <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button variant="secondary" className="w-full">Get Started</Button>
                            </Card>
                        </motion.div>

                        {/* Professional */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="relative"
                        >
                            <div className="absolute top-0 right-1/2 translate-x-1/2 -mt-4 bg-accent text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-lg z-10 whitespace-nowrap">
                                ⭐ Most Popular
                            </div>
                            <Card className="h-full p-8 border-2 border-accent shadow-xl transform scale-105 z-0 relative">
                                <h3 className="text-2xl font-black text-accent mb-2">TIER 2: PROFESSIONAL</h3>
                                <p className="text-gray-500 mb-6 text-sm font-medium">Best for: Small to mid-size practices (3-10 providers)</p>
                                <div className="text-5xl font-black text-primary mb-2">4-6%</div>
                                <p className="text-gray-500 font-bold mb-8 uppercase text-xs tracking-wider">of collections</p>
                                <ul className="space-y-4 mb-8">
                                    <li className="font-bold text-primary border-b border-gray-100 pb-2">Everything in Starter, plus:</li>
                                    {['Advanced denial management', 'Credentialing support', 'Dedicated account manager', 'Custom reporting dashboards', 'Priority phone support', 'Quarterly business reviews'].map((item, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700 font-medium">
                                            <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button variant="primary" className="w-full text-lg shadow-lg shadow-accent/20">Get Started</Button>
                            </Card>
                        </motion.div>

                        {/* Enterprise */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <Card className="h-full p-8 border-t-8 border-t-primary">
                                <h3 className="text-xl font-black text-primary mb-2">TIER 3: ENTERPRISE</h3>
                                <p className="text-gray-500 mb-6 text-sm pb-1">Best for: Large practices or multi-location groups (10+ providers)</p>
                                <div className="text-4xl font-black text-primary mb-2">3-5%</div>
                                <p className="text-gray-500 font-bold mb-8 uppercase text-xs tracking-wider">of collections</p>
                                <ul className="space-y-4 mb-8">
                                    <li className="font-bold text-gray-700 border-b border-gray-100 pb-2">Everything in Professional, plus:</li>
                                    {['Practice management consulting', 'Full credentialing services', 'Advanced analytics', 'Custom integrations', '24/7 support', 'On-site training'].map((item, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                            <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button variant="secondary" className="w-full bg-gray-100 border-none hover:bg-gray-200">Contact Sales</Button>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Add-ons and Guarantees */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-black text-primary mb-8">What's Included (All Tiers)</h2>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {['HIPAA-compliant systems', 'No setup fees', 'No long-term contracts', '60-day money-back guarantee', 'Free revenue analysis', 'Month-to-month billing'].map(item => (
                                    <li key={item} className="flex items-center gap-2 bg-green-50/50 p-3 rounded-xl border border-green-100 font-bold text-primary">
                                        <CheckCircle2 className="text-green-500 shrink-0" size={18} />
                                        <span className="text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-black text-primary mb-8">Add-On Services</h2>
                            <ul className="space-y-4">
                                <li className="flex justify-between items-center border-b border-gray-100 pb-4">
                                    <span className="font-bold text-gray-700">Provider Credentialing</span>
                                    <span className="font-black text-accent">$500-$1,500 <span className="text-xs text-gray-400 font-normal">/provider</span></span>
                                </li>
                                <li className="flex justify-between items-center border-b border-gray-100 pb-4">
                                    <span className="font-bold text-gray-700">Coding Audits</span>
                                    <span className="font-black text-accent">Starts at $2,500</span>
                                </li>
                                <li className="flex justify-between items-center border-b border-gray-100 pb-4">
                                    <span className="font-bold text-gray-700">Practice Management Consulting</span>
                                    <span className="font-black text-accent">$200 <span className="text-xs text-gray-400 font-normal">/hour</span></span>
                                </li>
                                <li className="flex justify-between items-center pb-4">
                                    <span className="font-bold text-gray-700">EHR Setup & Training</span>
                                    <span className="font-black text-accent">Custom quote</span>
                                </li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Pricing;
