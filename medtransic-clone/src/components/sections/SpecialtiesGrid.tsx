import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SPECIALTIES } from '../../constants';
import Button from '../ui/Button';

export default function SpecialtiesGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-accent font-semibold mb-2 uppercase tracking-wider">What We Offer</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Specialty Medical Billing Services
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Expert solutions tailored to your specialty. Billing doesn't have to be complicated. 
            Our specialized billing teams are experts in ICD-10, CPT coding, and specialty-specific 
            procedures, ensuring you get reimbursed what you've rightfully earned.
          </p>
        </motion.div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {SPECIALTIES.map((specialty, index) => (
            <motion.div
              key={specialty.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100 rounded-xl p-6 hover:border-accent hover:shadow-lg transition-all duration-300 h-full group">
                {/* Icon */}
                <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <specialty.icon className="w-7 h-7 text-accent group-hover:text-white transition-colors" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">{specialty.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{specialty.description}</p>

                {/* Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-semibold text-sm group/link"
                >
                  Learn More About {specialty.title}
                  <ArrowRight className="group-hover/link:translate-x-1 transition-transform" size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="primary" size="lg">
            View All 50+ Medical Specialties
          </Button>
        </div>
      </div>
    </section>
  );
}
