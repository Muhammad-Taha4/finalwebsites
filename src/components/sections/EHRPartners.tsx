import React from 'react';
import { motion } from 'framer-motion';
import { PARTNERS } from '../../constants';
import { Image } from '../ui/Image';

export const EHRPartners: React.FC = () => {
    return (
        <section className="py-16 bg-white border-y border-gray-100">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="md:w-1/3">
                        <h3 className="text-2xl font-black text-primary mb-2 tracking-tight">Our EHR Partners</h3>
                        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Integrating with 50+ leading platforms</p>
                    </div>

                    <div className="md:w-2/3 flex flex-nowrap overflow-x-auto md:flex-wrap justify-start md:justify-end items-center gap-6 lg:gap-8 pb-4 md:pb-0 scrollbar-hide">
                        {PARTNERS.map((partner, index) => (
                            <motion.div
                                key={partner.name}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex-shrink-0 px-8 py-4 bg-[#f8f9fa] border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:scale-105 hover:bg-white transition-all duration-300"
                            >
                                <span className="text-xl font-black text-primary tracking-tighter italic">
                                    {partner.name}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
