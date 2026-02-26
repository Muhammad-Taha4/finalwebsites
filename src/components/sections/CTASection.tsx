import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Calendar, ShieldCheck, CreditCard, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'

export const CTASection: React.FC = () => {
    return (
        <section className="py-24 bg-accent relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-black/5 -skew-x-12 translate-x-1/2" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="container mx-auto px-4 md:px-6 relative z-10"
            >
                <div className="text-center max-w-4xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tight">
                        Ready to Maximize Your Revenue with Cure Bridge?
                    </h2>
                    <p className="text-white/80 text-lg md:text-xl mb-12 leading-relaxed">
                        Join 500+ practices across the USA that trust Cure Bridge for their billing and credentialing needs.
                        No setup fees, no hidden costs.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
                        <Link to="/contact">
                            <Button variant="secondary" size="lg" className="bg-white text-accent hover:bg-gray-50 gap-2 min-w-[240px]">
                                <Calendar size={20} /> Schedule Free Audit
                            </Button>
                        </Link>
                        <a href="tel:+17382011202" className="inline-flex">
                            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 gap-2 min-w-[240px]">
                                <Phone size={20} /> Call (738) 201-1202
                            </Button>
                        </a>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-white/20">
                        <div className="flex items-center justify-center gap-3 text-white font-bold">
                            <ShieldCheck className="text-white/60" />
                            <span>HIPAA Compliant</span>
                        </div>
                        <div className="flex items-center justify-center gap-3 text-white font-bold">
                            <CreditCard className="text-white/60" />
                            <span>US-Based Team</span>
                        </div>
                        <div className="flex items-center justify-center gap-3 text-white font-bold">
                            <Clock className="text-white/60" />
                            <span>24/7 Support</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};
