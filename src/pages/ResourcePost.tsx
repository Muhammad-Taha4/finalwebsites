import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Calendar, User, ArrowRight } from 'lucide-react';

const blogPosts: Record<string, any> = {
    'maximizing-rcm-efficiency': { title: 'Maximizing RCM Efficiency in 2024', category: 'BILLING', date: 'Feb 15, 2024', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80', author: 'Sarah Johnson' },
    'ai-medical-coding': { title: 'The Impact of AI on Medical Coding', category: 'TECHNOLOGY', date: 'Feb 10, 2024', image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=1200&q=80', author: 'Michael Chen' },
    'credentialing-best-practices': { title: 'Credentialing Best Practices for New Providers', category: 'CREDENTIALING', date: 'Feb 05, 2024', image: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=1200&q=80', author: 'John Smith' },
};

const ResourcePost: React.FC = () => {
    const { slug = '' } = useParams<{ slug: string }>();
    const post = blogPosts[slug] || { title: 'Understanding Medical Billing Trends', category: 'BILLING', date: 'Mar 01, 2024', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80', author: 'Cure Bridge Team' };

    return (
        <div className="pt-24 pb-16">
            <section className="relative pt-32 pb-48 bg-primary overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-accent/20 opacity-90" />
                <img src={post.image} alt="Background" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30 blur-sm" />

                <div className="container mx-auto px-4 relative z-10 text-center text-white max-w-4xl">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="inline-block bg-accent text-white px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-widest shadow-lg mb-8">
                        {post.category}
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl lg:text-7xl font-black mb-8 tracking-tight leading-tight"
                    >
                        {post.title}
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="flex items-center justify-center gap-6 text-gray-300 font-medium"
                    >
                        <div className="flex items-center gap-2"><User size={18} className="text-accent" /> {post.author}</div>
                        <div className="flex items-center gap-2"><Calendar size={18} className="text-accent" /> {post.date}</div>
                    </motion.div>
                </div>
            </section>

            <section className="bg-gray-50 pb-20 -mt-24 relative z-20">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">

                        {/* Main Content */}
                        <div className="w-full lg:w-2/3">
                            <Card className="p-8 md:p-12 shadow-2xl rounded-3xl border-0 relative">
                                <div className="prose prose-lg text-gray-600 max-w-none">
                                    <p className="text-2xl font-medium text-gray-800 leading-relaxed mb-8">
                                        The healthcare revenue cycle is becoming increasingly complex, driven by changing regulations, emerging technologies, and shifting payer requirements.
                                    </p>

                                    <h2 className="text-2xl font-black text-primary mt-12 mb-6">Introduction to Revenue Optimization</h2>
                                    <p>
                                        To maintain financial health, practices must adopt proactive strategies that address the entire patient journey. It's no longer sufficient to simply submit claims and wait for payment.
                                    </p>
                                    <p>
                                        Modern RCM requires a holistic approach that begins before the patient even walks through the door. This includes accurate eligibility verification, precise coding, and aggressive denial management techniques.
                                    </p>

                                    <div className="bg-blue-50 border-l-4 border-accent p-6 my-10 rounded-r-xl">
                                        <h3 className="text-xl font-bold text-primary mb-2">Key Takeaway</h3>
                                        <p className="m-0 text-gray-700 italic">Effective RCM is not a back-office function; it is a critical strategic imperative that impacts the entire practice's ability to deliver care.</p>
                                    </div>

                                    <h2 className="text-2xl font-black text-primary mt-12 mb-6">Implementing Best Practices</h2>
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">1. Front-End Accuracy</h3>
                                    <p>
                                        The vast majority of claim denials originate at the front desk. Missing signatures, incorrect insurance information, or inaccurate demographics form the bulk of first-pass rejections.
                                    </p>

                                    <h3 className="text-xl font-bold text-gray-800 mb-4">2. Clean Claims Validation</h3>
                                    <p>
                                        Scrubbing claims prior to submission against payer-specific rules dramatically increases the first-pass resolution rate. Our data shows that utilizing an intelligent clearinghouse layer prevents up to 85% of standard denials.
                                    </p>
                                </div>
                            </Card>

                            <div className="mt-12 bg-primary text-white p-10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
                                <div>
                                    <h3 className="text-2xl font-black mb-2">Need help optimizing your RCM?</h3>
                                    <p className="text-gray-300">Schedule a free consultation with our experts.</p>
                                </div>
                                <Button variant="accent" className="shrink-0 space-x-2"><span>Schedule Free Consultation</span> <ArrowRight size={18} /></Button>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="w-full lg:w-1/3">
                            <div className="sticky top-32 space-y-8">
                                <Card className="p-8 shadow-xl border-t-4 border-t-accent rounded-2xl">
                                    <h3 className="text-xl font-black text-primary mb-6">Recent Posts</h3>
                                    <ul className="space-y-6">
                                        {[
                                            { t: '10 Ways to Reduce Claim Denials', d: 'Jan 20, 2024' },
                                            { t: 'ICD-11 Transition Guide', d: 'Jan 15, 2024' },
                                            { t: 'Understanding MIPS Reporting', d: 'Jan 28, 2024' }
                                        ].map(r => (
                                            <li key={r.t} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                                                <a href="/resources" className="block group">
                                                    <h4 className="font-bold text-primary mb-1 group-hover:text-accent transition-colors leading-tight">{r.t}</h4>
                                                    <p className="text-sm font-medium text-gray-400 flex items-center gap-2"><Calendar size={14} /> {r.d}</p>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </Card>

                                <Card className="p-8 shadow-xl rounded-2xl bg-gradient-to-br from-primary to-primary-light text-white text-center">
                                    <h3 className="text-2xl font-black mb-4">Subscribe for Updates</h3>
                                    <p className="text-gray-300 mb-6 text-sm">Join 5,000+ providers receiving our weekly insights.</p>
                                    <input type="email" placeholder="Your Email" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-accent text-white placeholder-gray-400 mb-4" />
                                    <Button variant="accent" className="w-full">Subscribe</Button>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ResourcePost;
