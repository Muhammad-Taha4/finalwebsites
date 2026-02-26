import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQItemProps {
    question: string;
    answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-100 last:border-0">
            <button
                className="w-full text-left py-6 flex justify-between items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="text-lg font-bold text-primary">{question}</span>
                <ChevronDown
                    className={`text-accent transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    size={24}
                />
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-gray-600 leading-relaxed bg-gray-50/50 p-4 rounded-xl mb-4 border border-gray-100">{answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const faqs = [
    {
        category: 'GENERAL',
        items: [
            { q: 'What is medical billing?', a: 'Medical billing is the process of submitting and following up on claims with health insurance companies to receive payment for services provided by healthcare providers.' },
            { q: 'How long does it take to get started?', a: 'Most practices are fully onboarded within 2-3 weeks. We handle all the setup and training.' },
            { q: 'Do you require long-term contracts?', a: 'No. We offer month-to-month agreements with no long-term commitment required.' }
        ]
    },
    {
        category: 'PRICING & BILLING',
        items: [
            { q: 'How does percentage-based billing work?', a: 'You only pay based on what we collect. If we collect $100,000, and our rate is 5%, you pay $5,000.' },
            { q: 'Are there any hidden fees?', a: 'Absolutely not. No setup fees, no monthly minimums, no hidden charges.' },
            { q: 'What if my collections don\'t increase?', a: 'We offer a 60-day money-back guarantee. If you don\'t see improvement, you get a full refund.' }
        ]
    },
    {
        category: 'CREDENTIALING',
        items: [
            { q: 'How long does credentialing take?', a: 'Federal payers: 35-60 days. Commercial payers: 60-90 days.' },
            { q: 'What do I need for credentialing?', a: 'Medical license, DEA, board certification, malpractice insurance, W9, and CV.' }
        ]
    },
    {
        category: 'TECHNOLOGY & SUPPORT',
        items: [
            { q: 'What EHR systems do you work with?', a: 'We integrate with 50+ systems including Epic, Athenahealth, AdvancedMD, Kareo, and more.' },
            { q: 'Is my data secure?', a: 'Yes. We\'re HIPAA compliant with bank-level encryption and regular security audits.' },
            { q: 'What kind of support do you provide?', a: 'Email, phone, and chat support. Response time: under 2 hours during business hours.' },
            { q: 'Can I speak with someone right now?', a: 'Yes! Call (738) 201-1202 or use our live chat.' }
        ]
    }
];

const FAQ: React.FC = () => {
    return (
        <div className="pt-24 pb-16">
            {/* Hero */}
            <section className="relative py-24 bg-primary overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-accent/20 opacity-90" />
                <div className="container mx-auto px-4 relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-black mb-6 tracking-tight"
                    >
                        Frequently Asked Questions
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto"
                    >
                        Everything you need to know about Cure Bridge services
                    </motion.p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="space-y-16">
                        {faqs.map((group, index) => (
                            <motion.div
                                key={group.category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <h2 className="text-2xl font-black text-accent mb-6 border-b border-gray-100 pb-4 tracking-wider uppercase">
                                    {group.category}
                                </h2>
                                <div className="space-y-2">
                                    {group.items.map((item, i) => (
                                        <FAQItem key={i} question={item.q} answer={item.a} />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Contact CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-20 text-center bg-gray-50 p-12 rounded-3xl border border-gray-200"
                    >
                        <h2 className="text-3xl font-black text-primary mb-6">Still have questions?</h2>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="/contact" className="button bg-primary text-white hover:bg-primary-light px-8 py-4 text-lg font-bold rounded-xl transition-colors">
                                Contact Us
                            </a>
                            <a href="tel:+17382011202" className="button bg-white text-primary border-2 border-primary hover:bg-gray-50 px-8 py-4 text-lg font-bold rounded-xl transition-colors">
                                Call (738) 201-1202
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default FAQ;
