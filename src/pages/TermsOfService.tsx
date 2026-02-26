import React from 'react';
import { motion } from 'framer-motion';

const TermsOfService: React.FC = () => {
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
                        Terms of Service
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
                        <h2 className="text-2xl font-black text-primary mb-4">Agreement to Terms</h2>
                        <p>By accessing Cure Bridge services, you agree to these Terms of Service.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Services Description</h2>
                        <p>Cure Bridge provides medical billing, coding, and revenue cycle management services.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Client Responsibilities</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Provide accurate information</li>
                            <li>Timely documentation</li>
                            <li>Payment of fees</li>
                            <li>Compliance with regulations</li>
                        </ul>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Fees and Payment</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Percentage-based billing</li>
                            <li>Monthly invoicing</li>
                            <li>Payment terms: Net 15</li>
                        </ul>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Confidentiality</h2>
                        <p>Both parties agree to maintain confidentiality of proprietary information.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Termination</h2>
                        <p>Either party may terminate with 30 days written notice.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Limitation of Liability</h2>
                        <p>In no event shall Cure Bridge, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Dispute Resolution</h2>
                        <p>Any dispute arising from these Terms will be resolved through binding arbitration. The arbitration shall be conducted by a single, neutral arbitrator. The decision of the arbitrator will be final and binding.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-2xl font-black text-primary mb-4">Contact</h2>
                        <p>For legal inquiries: <a href="mailto:legal@curebridgercm.com" className="text-accent underline hover:text-primary transition-colors">legal@curebridgercm.com</a></p>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default TermsOfService;
