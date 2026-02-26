import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS } from '../../constants';
import { Card } from '../ui/Card';

const AnimatedCounter = ({ value }: { value: string }) => {
    const num = parseInt(value);
    const suffix = value.replace(/[0-9]/g, '');
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    useEffect(() => {
        if (inView && !isNaN(num)) {
            let start = 0;
            const duration = 2000;
            const increment = num / (duration / 16);
            const timer = setInterval(() => {
                start += increment;
                if (start >= num) {
                    setCount(num);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);
            return () => clearInterval(timer);
        }
    }, [inView, num]);

    if (isNaN(num)) return <div ref={ref}>{value}</div>;
    return <div ref={ref}>{count}{suffix}</div>;
};

export const StatsGrid: React.FC = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {STATS.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="text-center group border-b-4 border-b-transparent hover:border-b-accent transition-all">
                                <div className={`text-5xl font-black mb-2 transition-transform group-hover:scale-110 duration-300 ${stat.color}`}>
                                    <AnimatedCounter value={stat.value} />
                                </div>
                                <div className="text-gray-500 font-bold uppercase tracking-widest text-xs">
                                    {stat.label}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
