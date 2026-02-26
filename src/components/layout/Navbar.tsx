import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../../constants';
import { Button } from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';

export const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.4 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? 'bg-white/80 backdrop-blur-md shadow-lg py-3'
                : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between">
                    <Link to="/" className={`flex items-center gap-2 group cursor-pointer transition-all duration-300 origin-left ${isScrolled ? 'scale-90 opacity-90' : 'scale-100 opacity-100'}`}>
                        <img
                            src="/logo.png"
                            alt="Cure Bridge RCM"
                            className="h-10 w-auto cursor-pointer hover:opacity-90 transition-opacity"
                            loading="eager"
                            onError={(e) => {
                                e.currentTarget.src = '/vite.svg'
                            }}
                        />
                    </Link>

                    <div className="hidden lg:flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <div key={link.label} className="relative group">
                                <Link
                                    to={link.href}
                                    className={`flex items-center gap-1 text-sm font-semibold transition-colors ${isScrolled ? 'text-gray-700 hover:text-accent' : 'text-primary/80 hover:text-primary'
                                        }`}
                                >
                                    {link.label}
                                    {link.dropdown && <ChevronDown size={14} />}
                                </Link>

                                {link.dropdown && (
                                    <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left -translate-y-2 group-hover:translate-y-0 py-2">
                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.label}
                                                to={item.href}
                                                className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-accent"
                                            >
                                                {item.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="hidden lg:flex items-center gap-4">
                        <a href="tel:+17382011202" className="flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors">
                            <Phone size={18} className="text-accent" />
                            <span className={isScrolled ? 'text-primary' : 'text-primary'}>(738) 201-1202</span>
                        </a>
                        {user ? (
                            <Link to="/dashboard">
                                <Button variant="accent" size="sm">Dashboard</Button>
                            </Link>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login">
                                    <Button variant="secondary" size="sm" className="bg-transparent border-primary/20">Login</Button>
                                </Link>
                                <Link to="/signup">
                                    <Button variant="accent" size="sm">Free Assessment</Button>
                                </Link>
                            </div>
                        )}
                    </div>

                    <button
                        className="lg:hidden text-primary"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-t mt-3 overflow-hidden shadow-xl"
                    >
                        <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
                            {NAV_LINKS.map((link) => (
                                <div key={link.label} className="flex flex-col gap-2">
                                    <Link to={link.href} className="text-lg font-bold text-primary" onClick={() => setIsMobileMenuOpen(false)}>
                                        {link.label}
                                    </Link>
                                    {link.dropdown && (
                                        <div className="pl-4 flex flex-col gap-2 border-l-2 border-gray-100 italic">
                                            {link.dropdown.map((item) => (
                                                <Link key={item.label} to={item.href} className="text-gray-500" onClick={() => setIsMobileMenuOpen(false)}>
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <div className="pt-4 border-t flex flex-col gap-4">
                                <a href="tel:+17382011202" className="flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors">
                                    <Phone size={18} className="text-accent" />
                                    <span>(738) 201-1202</span>
                                </a>
                                {user ? (
                                    <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                                        <Button variant="accent" className="w-full">Dashboard</Button>
                                    </Link>
                                ) : (
                                    <div className="flex flex-col gap-3">
                                        <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                                            <Button variant="secondary" className="w-full">Login</Button>
                                        </Link>
                                        <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                                            <Button variant="accent" className="w-full">Free Assessment</Button>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};
