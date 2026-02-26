import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ShieldCheck, PieChart, Zap } from 'lucide-react';
import { Image } from '../ui/Image';

export const MIPSSection: React.FC = () => {
    return (
        <section className="py-24 bg-gray-50 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative rounded-xl overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80"
                                alt="Medical Compliance Illustration"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-primary/10" />
                        </div>
                        <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 hidden md:block max-w-[280px]">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-accent/10 text-accent rounded-xl">
                                    <PieChart size={24} />
                                </div>
                                <div className="font-black text-primary">Compliance Expert</div>
                            </div>
                            <p className="text-sm text-gray-500 italic">"We handle the complexity of MIPS so you can focus on your patients."</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-6">
                            <ShieldCheck size={18} />
                            <span className="text-sm font-bold uppercase tracking-wider">Quality Reporting</span>
                        </div>
                        <h2 className="text-4xl font-black text-primary mb-8 tracking-tight">
                            Expert MIPS Reporting & Compliance Solutions
                        </h2>
                        <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                            Our specialized team ensures your practice meets all regulatory requirements while maximizing your Medicare incentive payments.
                        </p>

                        <div className="space-y-6">
                            {[
                                { title: 'Quality Reporting', desc: 'Accurate data submission for all required quality measures.' },
                                { title: 'Improvement Activities', desc: 'Guidance on implementing and documenting improvement initiatives.' },
                                { title: 'Promoting Interoperability', desc: 'Ensuring your EHR and systems meet interoperability standards.' }
                            ].map((item) => (
                                <div key={item.title} className="flex gap-4">
                                    <div className="flex-shrink-0 mt-1">
                                        <CheckCircle className="text-green-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-primary mb-1">{item.title}</h4>
                                        <p className="text-gray-500 text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center gap-6">
                            <div className="p-4 bg-green-100 text-green-600 rounded-2xl">
                                <Zap size={32} />
                            </div>
                            <div>
                                <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Potential Bonus</div>
                                <div className="text-3xl font-black text-primary">Up to 9% Increase</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
