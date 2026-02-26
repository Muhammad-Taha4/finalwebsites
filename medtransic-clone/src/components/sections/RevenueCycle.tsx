import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Users, TrendingUp } from 'lucide-react';
import { SERVICES } from '../../constants';
import Card from '../ui/Card';
import Button from '../ui/Button';

export default function RevenueCycle() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary-light to-primary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Complete <span className="text-accent">Revenue Cycle Management</span>
            <br />
            from Patient to Payment
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            At Medtransic, we tackle every stage of your revenue cycle with precision-driven solutions and specialized 
            expertise—from first contact through final payment—so you can focus on what matters most: your patients.
          </p>
        </motion.div>

        {/* Technology Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Cpu, title: 'Technology-Driven', description: 'Advanced RCM platform with AI-powered analytics' },
            { icon: Users, title: 'Expert Oversight', description: 'Certified billers and coders monitoring your workflow' },
            { icon: TrendingUp, title: 'Revenue-Focused', description: 'Strategies designed to maximize your bottom line' }
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center"
            >
              <feature.icon className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="bg-white rounded-2xl p-8 h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                {service.features && (
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-gray-700">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
                
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-semibold group"
                >
                  Learn More About {service.title.split(' ')[0]}
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4">
          <Button variant="primary" size="lg">
            See Your RCM Analysis
          </Button>
          <Button variant="outline" size="lg">
            Learn Our Story
          </Button>
        </div>
      </div>
    </section>
  );
}
