import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, MessageSquare, Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES } from '../../constants';
import { Card } from '../ui/Card';

const iconMap = {
    Calculator: Calculator,
    MessageSquare: MessageSquare,
    Shield: Shield,
};

export const RevenueCycle: React.FC = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-black text-primary mb-6 tracking-tight">
                        Revenue Cycle Solutions Built for Results
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Our comprehensive RCM platform combines expert service with advanced technology to deliver superior financial outcomes.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {SERVICES.map((service, index) => {
                        const Icon = iconMap[service.icon as keyof typeof iconMap];
                        return (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="h-full flex flex-col items-start hover:shadow-xl transition-all duration-300 group border border-gray-100/50 hover:border-accent/30 relative overflow-hidden glass">
                                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="p-4 bg-gradient-to-br from-primary to-primary-light text-white rounded-2xl mb-8 group-hover:from-accent group-hover:to-blue-400 transition-all relative z-10 shadow-lg group-hover:shadow-accent/30">
                                        <Icon size={40} className="stroke-[1.5]" />
                                    </div>
                                    <h3 className="text-2xl font-black text-primary mb-4 group-hover:text-accent transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-500 mb-8 leading-relaxed">
                                        {service.description}
                                    </p>
                                    <ul className="space-y-4 mb-10 w-full flex-grow">
                                        {service.features.map((feature) => (
                                            <li key={feature} className="flex items-center gap-3 text-sm font-bold text-primary">
                                                <CheckCircle2 size={18} className="text-green-500 flex-shrink-0" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <a href="#" className="flex items-center gap-2 text-accent font-black uppercase tracking-wider text-sm hover:gap-3 transition-all">
                                        Learn More <ArrowRight size={18} />
                                    </a>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
