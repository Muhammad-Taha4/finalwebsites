import { motion } from 'framer-motion';
import { EHR_PARTNERS } from '../../constants';

export default function EHRPartners() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-accent font-semibold mb-2 uppercase tracking-wider">EHR Integrations</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Some EHRs We Work With
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Successfully integrated with leading EHR vendors to provide real-time data exchange 
            and billing synchronization
          </p>
        </motion.div>

        {/* EHR Logos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {EHR_PARTNERS.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center h-32">
                <h3 className="text-2xl font-bold text-gray-800">{partner.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600">
            + Integrated with 50+ more EHR systems including Athenahealth, Kareo, DrChrono, and more
          </p>
        </motion.div>
      </div>
    </section>
  );
}
