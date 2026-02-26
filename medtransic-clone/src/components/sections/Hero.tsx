import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES } from '../../constants';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary via-primary-light to-primary pt-32 pb-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge icon={CheckCircle2} color="green" className="mb-6">
              98% Approval Rate
            </Badge>

            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight">
              Get In-Network in{' '}
              <span className="text-green-400">60 Days</span>,{' '}
              <br />
              Not <span className="text-red-400">6 Months</span>
            </h1>

            <p className="text-gray-300 text-lg mb-8 max-w-xl">
              Every month without credentialing is revenue lost. We complete CAQH, PECOS, and payer 
              applications in 35 days for federal and 80 days for commercial — while you see patients.
            </p>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-green-500/20 backdrop-blur-sm border border-green-500/30 rounded-xl p-6"
              >
                <div className="text-4xl font-bold text-green-400 mb-2">35 Days</div>
                <div className="text-green-300">Federal Insurance</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 rounded-xl p-6"
              >
                <div className="text-4xl font-bold text-blue-400 mb-2">80 Days</div>
                <div className="text-blue-300">Commercial Insurance</div>
              </motion.div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="lg" icon={ArrowRight}>
                Start Earning Sooner
              </Button>
              <Button variant="outline" size="lg">
                Contact Us
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 mt-8">
              <div className="flex items-center gap-2 text-green-400">
                <CheckCircle2 size={20} />
                <span>99% Accuracy</span>
              </div>
              <div className="flex items-center gap-2 text-green-400">
                <CheckCircle2 size={20} />
                <span>25% More Revenue</span>
              </div>
              <div className="flex items-center gap-2 text-green-400">
                <CheckCircle2 size={20} />
                <span>60% Faster Payments</span>
              </div>
            </div>
          </motion.div>

          {/* Right - Doctor Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={IMAGES.hero}
                alt="Healthcare Professional"
                className="w-full h-auto object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute bottom-8 left-8 right-8 bg-white rounded-xl p-6 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-green-500 text-3xl font-bold">+25%</div>
                  <div className="text-gray-600">Revenue Growth</div>
                  <div className="text-sm text-gray-500">Average increase for practices</div>
                </div>
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="text-white" size={24} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-16"
        >
          <div className="bg-white px-6 py-3 rounded-lg shadow-lg">
            <span className="text-red-600 font-bold text-lg">USA NEWS</span>
          </div>
          <div className="bg-white px-6 py-3 rounded-lg shadow-lg">
            <span className="text-gray-800 font-bold text-lg">DIGITAL JOURNAL</span>
          </div>
        </motion.div>
      </div>

      {/* Carousel Navigation (decorative) */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2">
        <button className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
          <ChevronLeft size={24} />
        </button>
      </div>
      <div className="absolute right-8 top-1/2 -translate-y-1/2">
        <button className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
