import { motion } from 'framer-motion';
import { STATS } from '../../constants';
import Card from '../ui/Card';

export default function StatsGrid() {
  const colorClasses = {
    green: 'text-green-400 border-green-500/30',
    blue: 'text-blue-400 border-blue-500/30',
    orange: 'text-orange-400 border-orange-500/30',
    purple: 'text-purple-400 border-purple-500/30',
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary-light to-primary-dark">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm font-semibold mb-2 uppercase tracking-wider">
            Technology Delivers Exceptional Outcomes
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Transform Your Practice's{' '}
            <span className="text-accent">Financial Performance</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Experience the power of comprehensive revenue cycle management that combines cutting-edge 
            technology with expert human oversight to maximize your practice's success.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-2xl p-6 hover:border-accent/50 transition-all duration-300">
                <div className={`text-5xl font-bold mb-2 ${colorClasses[stat.color]}`}>
                  {stat.value}
                </div>
                <div className="text-white font-semibold mb-1">{stat.label}</div>
                {stat.description && (
                  <div className="text-gray-400 text-sm">{stat.description}</div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
