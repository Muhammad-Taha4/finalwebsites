import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy: React.FC = () => {
    return (
        <div className="pt-24 pb-16">
            <section className="relative py-24 bg-primary overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-accent/20 opacity-90" />
                <div className="container mx-auto px-4 relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-black mb-6 tracking-tight"
                    >
                        Privacy Policy
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto"
                    >
                        Last Updated: February 27, 2024
                    </motion.p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-4xl text-gray-700 leading-relaxed space-y-12">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Introduction</h2>
                        <p>Cure Bridge RCM ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Information We Collect</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Personal Information (name, email, phone)</li>
                            <li>Practice Information</li>
                            <li>Financial Information</li>
                            <li>Protected Health Information (PHI)</li>
                            <li>Usage Data</li>
                        </ul>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">How We Use Your Information</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Provide billing and RCM services</li>
                            <li>Process payments</li>
                            <li>Communicate with you</li>
                            <li>Improve our services</li>
                            <li>Comply with legal obligations</li>
                        </ul>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">HIPAA Compliance</h2>
                        <p>We are fully HIPAA compliant and maintain strict safeguards for all Protected Health Information (PHI).</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Data Security</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>256-bit encryption</li>
                            <li>Secure data centers</li>
                            <li>Regular security audits</li>
                            <li>Employee training</li>
                            <li>Access controls</li>
                        </ul>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Your Rights</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Access your data</li>
                            <li>Request corrections</li>
                            <li>Request deletion</li>
                            <li>Opt-out of communications</li>
                        </ul>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Contact Us</h2>
                        <p>For privacy questions: <a href="mailto:privacy@curebridgercm.com" className="text-accent underline hover:text-primary transition-colors">privacy@curebridgercm.com</a></p>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default PrivacyPolicy;
