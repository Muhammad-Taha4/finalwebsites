import React from 'react';
import { motion } from 'framer-motion';
import {
    Clock, Stethoscope, Users, Mic, Heart, Activity, Dumbbell, ClipboardList
} from 'lucide-react';
import { SPECIALTIES } from '../../constants';
import { Card } from '../ui/Card';

const iconMap = {
    Clock: Clock,
    Stethoscope: Stethoscope,
    Users: Users,
    Mic: Mic,
    Heart: Heart,
    Activity: Activity,
    Dumbbell: Dumbbell,
    ClipboardList: ClipboardList,
};

export const SpecialtiesGrid: React.FC = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-black text-primary mb-6 tracking-tight">
                        Comprehensive Specialties Support
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Expertise across diverse medical fields ensures accurate coding and maximum reimbursement.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {SPECIALTIES.map((specialty, index) => {
                        const Icon = iconMap[specialty.icon as keyof typeof iconMap];
                        return (
                            <motion.div
                                key={specialty.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card className="hover:bg-primary hover:text-white transition-all duration-300 group cursor-pointer border-none shadow-md">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-blue-100 text-accent rounded-xl group-hover:bg-white group-hover:text-primary transition-colors">
                                            <Icon size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-black text-lg group-hover:text-white transition-colors">
                                                {specialty.title}
                                            </h4>
                                            <p className="text-sm text-gray-500 group-hover:text-gray-300 transition-colors">
                                                Professional Billing
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
