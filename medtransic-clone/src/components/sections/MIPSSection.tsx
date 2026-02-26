import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { IMAGES } from '../../constants';
import Button from '../ui/Button';

export default function MIPSSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={IMAGES.mips}
                alt="MIPS Compliance Solutions"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600">MIPS Reporting</div>
                    <div className="text-2xl font-bold text-accent">99.8% Accuracy</div>
                  </div>
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="text-white" size={24} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-orange-500/10 px-4 py-2 rounded-full mb-6">
              <AlertCircle className="text-orange-500" size={20} />
              <span className="text-orange-700 font-semibold">FREE Webinar</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Expert MIPS Reporting &{' '}
              <span className="text-accent">Compliance Solutions</span>
            </h2>

            <p className="text-gray-600 text-lg mb-8">
              Navigating MIPS can be complex, but it doesn't have to be. Our MIPS specialists are 
              trained professionals built on giving bureaus to assist healthcare organizations with 
              their MIPS reporting and get paid for doing so.
            </p>

            <p className="text-gray-600 mb-8">
              With our effective, easy and affordable plans, we will help you to avoid the financial 
              penalties, earn well from your practice, submit your data without flaw, and stay compliant 
              with the ongoing rules on MIPS.
            </p>

            {/* Features */}
            <div className="space-y-4 mb-8">
              {[
                'Quality Reporting',
                'Improvement Activities & Cost',
                'Promoting Interoperability (PI)',
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="text-white" size={16} />
                  </div>
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <Button variant="primary" size="lg">
              Explore MIPS Services
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
