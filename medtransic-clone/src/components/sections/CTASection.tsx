import { motion } from 'framer-motion';
import { Phone, Calendar, CreditCard } from 'lucide-react';
import Button from '../ui/Button';

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-accent to-accent-hover">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Optimize Your Revenue Cycle?
          </h2>
          <p className="text-white/90 text-lg max-w-3xl mx-auto mb-10">
            Partner with Medtransic for expert medical billing services that maximize reimbursements, 
            reduce denials, and accelerate your cash flow.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button variant="secondary" size="lg" icon={Calendar}>
              Schedule Free Consultation
            </Button>
            <a
              href="tel:8886080860"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-accent transition-all duration-200"
            >
              <Phone size={20} />
              (888) 608-0860
            </a>
          </div>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { icon: Calendar, text: 'HIPAA Compliant' },
              { icon: CreditCard, text: 'Zero Down Payment' },
              { icon: Phone, text: 'In-PartPay' },
            ].map((feature) => (
              <div key={feature.text} className="flex items-center gap-2 text-white">
                <feature.icon size={20} />
                <span className="font-semibold">{feature.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
