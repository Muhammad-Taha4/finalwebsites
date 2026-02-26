import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Shield, Target, Users, CheckCircle, BarChart3, Clock } from 'lucide-react';

const About: React.FC = () => {
    return (
        <div className="pt-24 pb-16">
            {/* Hero */}
            <section className="relative py-24 bg-primary overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-accent/20 opacity-90" />
                <div className="container mx-auto px-4 relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-black mb-6"
                    >
                        About Cure Bridge
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto mb-10"
                    >
                        Transforming Medical Billing Since 2015
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Button variant="accent" size="lg">Schedule Free Consultation</Button>
                    </motion.div>
                </div>
            </section>

            {/* Mission */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-black text-primary mb-8"
                    >
                        Our Mission
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-gray-600 space-y-6 text-left md:text-center"
                    >
                        <p>
                            Cure Bridge was founded with a simple mission: to help healthcare providers maximize revenue while minimizing administrative burden. With over 500+ practices served nationwide, we've become a trusted partner in medical billing and revenue cycle management.
                        </p>
                        <p>
                            We understand that every denied claim and delayed payment impacts your ability to provide exceptional patient care. That's why we've built a comprehensive RCM solution that combines cutting-edge technology with expert human oversight.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-16 bg-gray-50 border-y border-gray-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: '500+', label: 'Practices Served' },
                            { value: '98%', label: 'Clean Claims Rate' },
                            { value: '15+', label: 'Years Experience' },
                            { value: '$500M+', label: 'Revenue Managed' },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-4xl font-black text-accent mb-2">{stat.value}</div>
                                <div className="text-sm font-bold uppercase tracking-wider text-gray-500">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-black text-primary mb-12 text-center">Our Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {[
                            { title: 'Integrity', desc: 'We operate with complete transparency and honesty in every interaction.', icon: Shield },
                            { title: 'Excellence', desc: 'We deliver exceptional results through continuous improvement and innovation.', icon: Target },
                            { title: 'Partnership', desc: "Your success is our success. We're in this together.", icon: Users },
                            { title: 'Compliance', desc: 'We maintain the highest standards of HIPAA and regulatory compliance.', icon: CheckCircle },
                        ].map((value, i) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="h-full group hover:border-accent transition-colors">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-accent group-hover:text-white transition-colors">
                                            <value.icon size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black text-primary mb-2">{value.title}</h3>
                                            <p className="text-gray-600">{value.desc}</p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-black text-primary mb-12 text-center">Leadership Team</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[
                            { name: 'John Smith', role: 'Founder & CEO', bio: '20+ years in healthcare revenue cycle management' },
                            { name: 'Sarah Johnson', role: 'Chief Operating Officer', bio: 'Expert in practice optimization and operational excellence' },
                            { name: 'Michael Chen', role: 'Chief Technology Officer', bio: 'Leading our technology innovation and AI integration' },
                        ].map((leader, i) => (
                            <motion.div
                                key={leader.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                            >
                                <Card className="text-center h-full">
                                    <div className="w-24 h-24 rounded-full bg-primary/10 mx-auto flex items-center justify-center mb-6">
                                        <Users className="text-primary" size={32} />
                                    </div>
                                    <h3 className="text-xl font-black text-primary mb-1">{leader.name}</h3>
                                    <div className="text-accent font-bold text-sm uppercase tracking-wider mb-4">{leader.role}</div>
                                    <p className="text-gray-600 italic">"{leader.bio}"</p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h2 className="text-4xl font-black text-primary mb-12 text-center">Why Choose Cure Bridge</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {[
                            'US-Based Team (no offshore outsourcing)',
                            '24/7 Support',
                            'Advanced Technology Platform',
                            'Certified Medical Coders',
                            'HIPAA Compliant Systems',
                            'Dedicated Account Managers',
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100"
                            >
                                <CheckCircle className="text-green-500 shrink-0" size={24} />
                                <span className="font-bold text-primary">{item}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-accent relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-black/5 -skew-x-12 translate-x-1/2" />
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="container mx-auto px-4 relative z-10 text-center"
                >
                    <h2 className="text-4xl font-black text-white mb-8">Ready to Partner with Cure Bridge?</h2>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button variant="primary" size="lg" className="bg-white text-primary hover:bg-gray-100">Schedule Free Audit</Button>
                        <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 hover:text-white">Call (738) 201-1202</Button>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default About;
