import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Youtube, Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

const NewsletterForm = () => {
    const [email, setEmail] = React.useState('');
    const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;
        setStatus('loading');

        const { error } = await supabase
            .from('newsletter_subscriptions')
            .insert([{ email }]);

        if (error) {
            console.error('Newsletter error:', error);
            setStatus('error');
        } else {
            setStatus('success');
            setEmail('');
        }
    };

    if (status === 'success') {
        return (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2 text-green-400 bg-green-400/10 p-3 rounded-xl border border-green-400/20">
                <CheckCircle2 size={18} />
                <span className="text-sm font-bold">Successfully Subscribed!</span>
            </motion.div>
        );
    }

    return (
        <form onSubmit={handleSubscribe} className="relative group">
            <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={status === 'loading'}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all pr-12 text-white placeholder-gray-500"
            />
            <button
                type="submit"
                disabled={status === 'loading'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-accent text-white rounded-lg hover:bg-accent/80 transition-colors disabled:opacity-50"
            >
                {status === 'loading' ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                    <Send size={16} />
                )}
            </button>
            {status === 'error' && <p className="text-[10px] text-red-400 mt-2 font-bold uppercase">Something went wrong. Try again.</p>}
        </form>
    );
};

export const Footer: React.FC = () => {
    return (
        <footer className="bg-primary text-white pt-20 pb-10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="flex flex-col gap-6">
                        <Link to="/" className="flex items-center gap-2 group cursor-pointer hover:opacity-80 transition-opacity">
                            <img
                                src="/logo.png"
                                alt="Cure Bridge RCM"
                                className="h-10 w-auto"
                                loading="lazy"
                            />
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Cure Bridge provides comprehensive medical billing services that maximize reimbursements, reduce denials, and accelerate cash flow for healthcare practices nationwide.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Facebook size={18} /></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Twitter size={18} /></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Linkedin size={18} /></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Youtube size={18} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Services</h4>
                        <ul className="flex flex-col gap-3 text-gray-400 text-sm">
                            <li><Link to="/services/medical-billing" className="hover:text-white transition-colors">Medical Billing</Link></li>
                            <li><Link to="/services/medical-coding" className="hover:text-white transition-colors">Medical Coding</Link></li>
                            <li><Link to="/services/revenue-cycle-management" className="hover:text-white transition-colors">Revenue Cycle Management</Link></li>
                            <li><Link to="/services/credentialing" className="hover:text-white transition-colors">Provider Credentialing</Link></li>
                            <li><Link to="/specialties/family-medicine" className="hover:text-white transition-colors">Practice Management</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Resources</h4>
                        <ul className="flex flex-col gap-3 text-gray-400 text-sm">
                            <li><Link to="/resources" className="hover:text-white transition-colors">Blog & Articles</Link></li>
                            <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                            <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Compliance Portal</Link></li>
                            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing Plans</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Contact Us</h4>
                        <ul className="flex flex-col gap-4 text-gray-400 text-sm mb-8">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-accent flex-shrink-0" />
                                <span>1209 MOUNTAIN ROAD PL NE STE R<br />ALBUQUERQUE, NM 87110</span>
                            </li>
                            <a href="tel:+17382011202" className="flex items-center gap-3 hover:text-white transition-colors">
                                <Phone size={18} className="text-accent flex-shrink-0" />
                                <span>(738) 201-1202</span>
                            </a>
                            <a href="mailto:Info@curebridgercm.com" className="flex items-center gap-3 hover:text-white transition-colors">
                                <Mail size={18} className="text-accent flex-shrink-0" />
                                <span>Info@curebridgercm.com</span>
                            </a>
                        </ul>

                        <div className="space-y-4">
                            <h4 className="text-sm font-bold uppercase tracking-widest text-white/50">Stay Updated</h4>
                            <NewsletterForm />
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-xs text-center md:text-left">
                        © 2024 Cure Bridge RCM. All rights reserved. Empowering healthcare providers nationwide.
                    </p>
                    <div className="flex gap-6 text-gray-500 text-xs">
                        <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
                        <Link to="/terms-of-service" className="hover:text-white">Terms of Service</Link>
                        <Link to="/privacy-policy" className="hover:text-white">HIPAA Compliance</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
