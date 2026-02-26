import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ArrowRight, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';

const blogPosts = [
    { title: 'Maximizing RCM Efficiency in 2024', category: 'BILLING', date: 'Feb 15, 2024', excerpt: 'Learn the top strategies to improve your practice revenue cycle.', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80', slug: 'maximizing-rcm-efficiency' },
    { title: 'The Impact of AI on Medical Coding', category: 'TECHNOLOGY', date: 'Feb 10, 2024', excerpt: 'How artificial intelligence is changing the landscape of medical coding.', image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&q=80', slug: 'ai-medical-coding' },
    { title: 'Credentialing Best Practices for New Providers', category: 'CREDENTIALING', date: 'Feb 05, 2024', excerpt: 'Avoid common pitfalls when starting your new practice credentialing.', image: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=600&q=80', slug: 'credentialing-best-practices' },
    { title: 'Understanding MIPS Reporting Requirements', category: 'COMPLIANCE', date: 'Jan 28, 2024', excerpt: 'Navigate the complex world of MIPS reporting with our comprehensive guide.', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80', slug: 'understanding-mips' },
    { title: '10 Ways to Reduce Claim Denials', category: 'BILLING', date: 'Jan 20, 2024', excerpt: 'Actionable steps to ensure your claims get paid on the first submission.', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80', slug: 'reduce-claim-denials' },
    { title: 'ICD-11 Transition Guide', category: 'CODING', date: 'Jan 15, 2024', excerpt: 'Prepare your practice for the upcoming transition to ICD-11 coding standards.', image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600&q=80', slug: 'icd-11-transition' },
];

const categories = ['All Articles', 'BILLING', 'CODING', 'CREDENTIALING', 'COMPLIANCE', 'TECHNOLOGY', 'PRACTICE MANAGEMENT'];

const Resources: React.FC = () => {
    const [filter, setFilter] = useState('All Articles');
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleNewsletterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const { error } = await supabase
                .from('newsletter_subscriptions')
                .insert([{ email: newsletterEmail }]);

            if (error) throw error;
            setStatus('success');
            setNewsletterEmail('');
        } catch (err) {
            console.error('Newsletter error:', err);
            setStatus('error');
        }
    };

    const filteredPosts = filter === 'All Articles' ? blogPosts : blogPosts.filter(p => p.category === filter);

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
                        Cure Bridge Resource Center
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto mb-10"
                    >
                        Expert insights on medical billing, coding, and practice management
                    </motion.p>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="flex flex-wrap gap-4 justify-center mb-16">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-4 py-2 rounded-full font-bold text-sm tracking-wider uppercase transition-colors ${filter === cat ? 'bg-accent text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-accent hover:text-accent'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence>
                            {filteredPosts.map((post) => (
                                <motion.div
                                    key={post.title}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Link to={`/resources/${post.slug}`} className="block h-full">
                                        <Card className="h-full group hover:border-accent p-0 overflow-hidden flex flex-col cursor-pointer">
                                            <div className="relative h-48 overflow-hidden">
                                                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                                <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                                                    {post.category}
                                                </div>
                                            </div>
                                            <div className="p-6 flex flex-col flex-grow">
                                                <div className="flex items-center gap-2 text-sm text-gray-400 mb-3 font-medium">
                                                    <Calendar size={16} /> <span>{post.date}</span>
                                                </div>
                                                <h3 className="text-xl font-black text-primary mb-3 group-hover:text-accent transition-colors">{post.title}</h3>
                                                <p className="text-gray-600 flex-grow mb-6 leading-relaxed">{post.excerpt}</p>
                                                <div className="font-bold text-accent flex items-center gap-2 mt-auto group-hover:gap-3 transition-all">
                                                    Read More <ArrowRight size={18} />
                                                </div>
                                            </div>
                                        </Card>
                                    </Link>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <div className="mt-20">
                        <div className="bg-primary text-white p-12 rounded-3xl overflow-hidden relative text-center">
                            <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10" />
                            <h2 className="text-3xl font-black mb-4">Get weekly billing tips delivered to your inbox</h2>

                            {status === 'success' ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-accent/20 border border-accent/30 rounded-xl p-4 mt-8"
                                >
                                    <p className="font-bold">Thanks for subscribing! Check your inbox soon.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mt-8">
                                    <input
                                        type="email"
                                        required
                                        value={newsletterEmail}
                                        onChange={(e) => setNewsletterEmail(e.target.value)}
                                        placeholder="Enter your email address"
                                        className="flex-grow bg-white/10 border border-white/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent text-white placeholder-gray-400"
                                    />
                                    <Button type="submit" variant="accent" className="shrink-0 shadow-lg shadow-accent/20" disabled={status === 'loading'}>
                                        {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
                                    </Button>
                                </form>
                            )}
                            {status === 'error' && (
                                <p className="text-red-400 text-sm mt-4 font-bold">Something went wrong. Please try again.</p>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Resources;
