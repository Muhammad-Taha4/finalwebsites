import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';

export const Newsletter: React.FC = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setIsSubmitted(true);
            setEmail('');
            setTimeout(() => setIsSubmitted(false), 5000);
        }
    };

    return (
        <section className="py-20 bg-primary relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-lg rounded-[2rem] p-8 md:p-16 border border-white/10 text-center">
                    <h2 className="text-3xl md:text-4xl font-black text-white mb-6 tracking-tight">
                        Stay Updated with Cure Bridge Insights
                    </h2>
                    <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
                        Get the latest insights on medical billing, coding changes, and compliance updates delivered to your inbox.
                    </p>

                    <AnimatePresence mode="wait">
                        {!isSubmitted ? (
                            <motion.form
                                key="form"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onSubmit={handleSubmit}
                                className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
                            >
                                <input
                                    type="email"
                                    placeholder="Enter your email for billing tips"
                                    className="flex-grow bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                <Button variant="accent" size="lg" className="gap-2">
                                    Subscribe <Send size={18} />
                                </Button>
                            </motion.form>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center gap-4 text-green-400"
                            >
                                <CheckCircle2 size={48} />
                                <div className="text-2xl font-black">✓ Subscribed! Check your inbox.</div>
                                <p className="text-gray-400">You'll receive our next newsletter soon.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};
