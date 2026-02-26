import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BadgeCheck, Zap, BarChart3, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Image } from '../ui/Image';

export const Hero: React.FC = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 1000], [0, 500]);

    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-primary">
            <motion.div style={{ y: y1 }} className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-accent/20 opacity-90" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 text-accent px-4 py-2 rounded-full mb-8">
                            <BadgeCheck size={18} />
                            <span className="text-sm font-bold uppercase tracking-wider">Trusted by 500+ US Healthcare Practices</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-8 tracking-tight">
                            Get In-Network in 60 Days with Cure Bridge
                        </h1>

                        <p className="text-gray-300 text-lg md:text-xl mb-10 leading-relaxed max-w-xl">
                            Expert medical billing and revenue cycle management. We complete CAQH, PECOS, and payer applications faster than anyone - while you focus on patients.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <Link to="/contact">
                                <Button variant="accent" size="lg" className="gap-2">
                                    Start Earning Sooner <ArrowRight size={20} />
                                </Button>
                            </Link>
                            <a href="tel:+17382011202" className="inline-flex">
                                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 gap-2">
                                    <Phone size={20} /> Call (738) 201-1202
                                </Button>
                            </a>
                        </div>

                        <div className="flex items-center gap-8 border-t border-white/10 pt-8">
                            <div className="grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                                <span className="text-white font-black text-xl tracking-tighter italic">USA NEWS</span>
                            </div>
                            <div className="grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                                <span className="text-white font-black text-xl tracking-tighter italic uppercase">Digital Journal</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
                            <Image
                                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80"
                                alt="Medical Professional"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                        </div>

                        <motion.div
                            initial={{ x: 50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="absolute -top-8 -right-8 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 hidden sm:block"
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-green-100 text-green-600 rounded-xl">
                                    <Zap size={24} />
                                </div>
                                <div>
                                    <div className="text-2xl font-black text-primary">35 Days</div>
                                    <div className="text-xs font-bold text-gray-500 uppercase">Federal Insurance</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ x: -50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.7, duration: 0.5 }}
                            className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 hidden sm:block"
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                                    <BarChart3 size={24} />
                                </div>
                                <div>
                                    <div className="text-2xl font-black text-primary">80 Days</div>
                                    <div className="text-xs font-bold text-gray-500 uppercase">Commercial Insurance</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
