import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const BlogSection: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const blogPosts = [
    {
      id: 1,
      title: 'Les secrets de notre sauce signature',
      excerpt: 'Découvrez les ingrédients et techniques qui font le succès de notre sauce signature, élaborée par notre chef.',
      date: '15 juillet 2025',
      image: 'https://images.pexels.com/photos/1435895/pexels-photo-1435895.jpeg',
      category: 'Cuisine'
    },
    {
      id: 2,
      title: 'Rencontre avec nos producteurs locaux',
      excerpt: 'Nous vous présentons les artisans qui fournissent les produits d\'exception que nous utilisons dans nos plats.',
      date: '2 juillet 2025',
      image: 'https://images.pexels.com/photos/6697295/pexels-photo-6697295.jpeg',
      category: 'Terroir'
    },
    {
      id: 3,
      title: 'Événement : Soirée dégustation vins et fromages',
      excerpt: 'Ne manquez pas notre prochaine soirée thématique avec notre sommelier qui vous fera découvrir des accords parfaits.',
      date: '25 juin 2025',
      image: 'https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg',
      category: 'Événements'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="blog" className="py-20 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Notre Blog & Actualités</h2>
          <div className="w-20 h-1 bg-[#FF6F00] mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Restez informés des dernières nouvelles, événements et secrets culinaires partagés par notre équipe.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {blogPosts.map((post) => (
            <motion.div
              key={post.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="h-52 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-medium text-[#FF6F00] bg-[#FFF0E0] px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-sm text-gray-500">{post.date}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2 hover:text-[#FF6F00] transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {post.excerpt}
                </p>
                <motion.a
                  href="#"
                  className="inline-flex items-center text-[#FF6F00] font-medium hover:underline"
                  whileHover={{ x: 5 }}
                >
                  Lire l'article
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <motion.button
            className="px-8 py-3 bg-white border-2 border-[#FF6F00] text-[#FF6F00] hover:bg-[#FF6F00] hover:text-white font-medium rounded-full text-lg transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous les articles
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;
