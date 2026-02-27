import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Phone, Mail, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        practiceName: '',
        specialty: '',
        numberOfProviders: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const { error } = await supabase
                .from('contact_submissions')
                .insert([
                    {
                        full_name: formData.fullName,
                        email: formData.email,
                        phone: formData.phone,
                        practice_name: formData.practiceName,
                        specialty: formData.specialty,
                        number_of_providers: formData.numberOfProviders,
                        message: formData.message,
                    }
                ]);

            if (error) throw error;
            setStatus('success');
            setFormData({ fullName: '', email: '', phone: '', practiceName: '', specialty: '', numberOfProviders: '', message: '' });
        } catch (err) {
            console.error('Submission error:', err);
            setStatus('error');
        }
    };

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
                        Get in Touch with Cure Bridge
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto"
                    >
                        Schedule your free practice assessment today
                    </motion.p>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full p-8 shadow-xl">
                                <h2 className="text-3xl font-black text-primary mb-8">Send us a message</h2>

                                {status === 'success' ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
                                    >
                                        <CheckCircle className="text-green-500 mx-auto mb-4" size={48} />
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                                        <p className="text-gray-600 mb-6">Thank you for reaching out. Our team will contact you within 24 hours.</p>
                                        <Button onClick={() => setStatus('idle')} variant="outline">Send Another Message</Button>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {status === 'error' && (
                                            <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700">
                                                <AlertCircle size={20} />
                                                <p className="text-sm">There was an error sending your message. Please try again.</p>
                                            </div>
                                        )}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Full Name *</label>
                                                <input name="fullName" value={formData.fullName} onChange={handleChange} type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" required />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Email Address *</label>
                                                <input name="email" value={formData.email} onChange={handleChange} type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" required />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Phone Number *</label>
                                                <input name="phone" value={formData.phone} onChange={handleChange} type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" required />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Practice Name *</label>
                                                <input name="practiceName" value={formData.practiceName} onChange={handleChange} type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" required />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Specialty *</label>
                                                <select name="specialty" value={formData.specialty} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" required>
                                                    <option value="">Select Specialty</option>
                                                    <option value="cardiology">Cardiology</option>
                                                    <option value="urgent-care">Urgent Care</option>
                                                    <option value="family-medicine">Family Medicine</option>
                                                    <option value="other">Other</option>
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700">Number of Providers</label>
                                                <select name="numberOfProviders" value={formData.numberOfProviders} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all">
                                                    <option value="">Select Size</option>
                                                    <option value="1-5">1 - 5</option>
                                                    <option value="6-10">6 - 10</option>
                                                    <option value="11+">11+</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700">Message / Questions *</label>
                                            <textarea name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all" required></textarea>
                                        </div>
                                        <Button type="submit" variant="primary" className="w-full py-4 text-lg" disabled={status === 'loading'}>
                                            {status === 'loading' ? 'Sending...' : 'Submit Request'}
                                        </Button>
                                    </form>
                                )}
                            </Card>
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-4 rounded-xl text-primary mt-1">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-primary mb-2">Phone</h3>
                                    <p className="text-xl font-bold text-accent mb-2">(738) 201-1202</p>
                                    <p className="text-gray-500 text-sm">Monday-Friday: 8 AM - 8 PM EST</p>
                                    <p className="text-gray-500 text-sm">Saturday: 9 AM - 5 PM EST</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-4 rounded-xl text-primary mt-1">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-primary mb-2">Email</h3>
                                    <p className="text-gray-600 font-medium mb-1"><span className="font-bold">General:</span> Info@curebridgercm.com</p>
                                    <p className="text-gray-600 font-medium mb-1"><span className="font-bold">New Clients:</span> query@curebridgercm.com</p>
                                    <p className="text-gray-600 font-medium"><span className="font-bold">Support:</span> support@curebridgercm.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-4 rounded-xl text-primary mt-1">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-primary mb-2">Office</h3>
                                    <p className="text-gray-600 font-medium mb-1">1209 MOUNTAIN ROAD PL NE STE R</p>
                                    <p className="text-gray-600 font-medium mb-2">ALBUQUERQUE, NM 87110</p>
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Clock size={16} />
                                        <span>Mon-Fri: 8:00 AM - 6:00 PM EST</span>
                                    </div>
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <div className="w-full h-48 bg-gray-200 rounded-2xl overflow-hidden relative">
                                <img
                                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80"
                                    className="w-full h-full object-cover opacity-50 grayscale"
                                    alt="Map placeholder"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="bg-white px-4 py-2 rounded-full shadow-lg font-bold text-primary flex items-center gap-2">
                                        <MapPin size={18} className="text-accent" /> View on Google Maps
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
