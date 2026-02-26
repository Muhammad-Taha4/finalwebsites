import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { BLOG_POSTS } from '../../constants';
import Button from '../ui/Button';

export default function BlogCards() {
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
          <p className="text-accent font-semibold mb-2 uppercase tracking-wider">Latest Insights</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Expert Medical Billing Insights
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Stay updated with our latest articles on billing best practices, compliance updates, 
            and revenue cycle management strategies.
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {BLOG_POSTS.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <article className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {post.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                    <Calendar size={16} />
                    <span>{post.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 mb-4 flex-1 line-clamp-3">{post.excerpt}</p>

                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-semibold group"
                  >
                    Read More
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
                  </a>
                </div>
              </article>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="primary" size="lg">
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  );
}
