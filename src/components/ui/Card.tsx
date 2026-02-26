import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
    return (
        <motion.div
            whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' }}
            className={`card bg-white rounded-2xl p-6 shadow-sm border border-gray-100 transition-shadow duration-300 ${className}`}
        >
            {children}
        </motion.div>
    );
};
