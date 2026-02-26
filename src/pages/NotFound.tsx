import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[#0a1628] flex items-center justify-center p-4">
            <div className="max-w-md w-full text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-9xl font-black text-white opacity-10">404</h1>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <h2 className="text-4xl font-black text-white mb-4">Lost in Transit?</h2>
                        <p className="text-gray-400 mb-8">
                            The page you're looking for was moved or doesn't exist.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/">
                                <Button variant="accent" className="gap-2">
                                    <Home size={18} /> Back Home
                                </Button>
                            </Link>
                            <Button
                                variant="outline"
                                className="border-white/20 text-white hover:bg-white/10 gap-2"
                                onClick={() => window.history.back()}
                            >
                                <ArrowLeft size={18} /> Go Back
                            </Button>
                        </div>
                    </div>
                </motion.div>

                <div className="mt-12 pt-12 border-t border-white/5">
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
                        Cure Bridge Revenue Cycle Management
                    </p>
                </div>
            </div>
        </div>
    );
}
