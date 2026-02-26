import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Tag, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BLOG_POSTS } from '../../constants';
import { Card } from '../ui/Card';
import { Image } from '../ui/Image';

export const BlogCards: React.FC = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl font-black text-primary mb-6 tracking-tight">
                            Latest from Our Resource Center
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Expert insights on medical billing, coding, and practice management strategies for 2024.
                        </p>
                    </div>
                    <Link to="/resources" className="flex items-center gap-2 text-accent font-black uppercase tracking-widest text-sm hover:gap-3 transition-all pb-2 border-b-2 border-accent/20">
                        View All Resources <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {BLOG_POSTS.map((post, index) => (
                        <motion.div
                            key={post.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full group overflow-hidden p-0 flex flex-col border-none shadow-lg">
                                <div className="relative h-56 overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-8 flex-grow flex flex-col">
                                    <div className="flex items-center gap-6 text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">
                                        <div className="flex items-center gap-1.5"><Calendar size={14} /> {post.date}</div>
                                        <div className="flex items-center gap-1.5"><Tag size={14} /> Managed Care</div>
                                    </div>
                                    <Link to={`/resources/${post.slug}`}>
                                        <h3 className="text-xl font-black text-primary mb-4 leading-tight group-hover:text-accent transition-colors cursor-pointer">
                                            {post.title}
                                        </h3>
                                    </Link>
                                    <p className="text-gray-500 mb-8 leading-relaxed line-clamp-2">
                                        {post.excerpt}
                                    </p>
                                    <div className="mt-auto">
                                        <Link to={`/resources/${post.slug}`} className="flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors group/link">
                                            Read More <ArrowRight size={18} className="transition-transform group-hover/link:translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
