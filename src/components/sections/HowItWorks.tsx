import React from 'react';
import { motion } from 'framer-motion';
import { STEPS } from '../../constants';

export const HowItWorks: React.FC = () => {
    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl font-black text-primary mb-6 tracking-tight">
                        How We Optimize Your Practice
                    </h2>
                    <p className="text-gray-600 text-lg">
                        A simple, 4-step process designed to get you in-network and maximize your collections.
                    </p>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-gray-100" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {STEPS.map((step, index) => (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left"
                            >
                                <div className="w-24 h-24 rounded-3xl bg-primary text-white flex items-center justify-center text-4xl font-black mb-8 shadow-2xl group hover:bg-accent transition-colors duration-300">
                                    {step.number}
                                </div>
                                <h3 className="text-xl font-black text-primary mb-4 leading-tight">
                                    {step.title}
                                </h3>
                                <p className="text-gray-500 leading-relaxed italic">
                                    "{step.description}"
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
