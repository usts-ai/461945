import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const AboutSection: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const features = [
    {
      title: "Cuisine Raffinée",
      description: "Des plats créatifs préparés avec des ingrédients frais et de saison par notre chef étoilé.",
      icon: "🍽️",
    },
    {
      title: "Cadre Élégant",
      description: "Un espace chaleureux et design pour créer une ambiance unique et mémorable.",
      icon: "✨",
    },
    {
      title: "Service Attentif",
      description: "Une équipe professionnelle et passionnée pour vous offrir une expérience sur mesure.",
      icon: "👨‍🍳",
    },
    {
      title: "Produits Locaux",
      description: "Nous privilégions les producteurs locaux et les circuits courts pour une cuisine responsable.",
      icon: "🌱",
    }
  ];

  return (
    <section id="à propos" className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="rounded-lg overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/2544829/pexels-photo-2544829.jpeg" 
                  alt="Chef en cuisine" 
                  className="w-full h-auto object-cover rounded-lg shadow-lg"
                />
              </div>
              <motion.div 
                className="absolute -bottom-10 -right-10 bg-[#FF6F00] rounded-lg p-6 shadow-xl hidden md:block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <p className="text-white font-medium text-lg">
                  "La cuisine est l'art de transformer des ingrédients simples en moments inoubliables."
                </p>
                <p className="text-white font-bold mt-2">- Chef Jean Dupont</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Notre Histoire</h2>
            <div className="w-16 h-1 bg-[#FF6F00] mb-6"></div>
            
            <p className="text-gray-700 mb-6 text-lg">
              Fondé en 2010 par le chef Jean Dupont, Le Gourmand s'est rapidement imposé comme une référence de la gastronomie française moderne. Notre établissement allie tradition culinaire et innovation, dans un cadre élégant au cœur de Paris.
            </p>
            
            <p className="text-gray-700 mb-8 text-lg">
              Chaque plat est pensé comme une expérience, mêlant saveurs, textures et présentation artistique. Notre mission est simple : vous offrir un voyage culinaire inoubliable, où chaque bouchée raconte une histoire.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: 0.1 * index + 0.5, duration: 0.5 }}
                >
                  <div className="flex-shrink-0 mr-4">
                    <span className="text-3xl">{feature.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-1">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="mt-10"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <motion.a
                href="#menu"
                className="inline-flex items-center font-medium text-lg text-[#FF6F00] hover:underline"
                whileHover={{ x: 5 }}
              >
                Découvrir notre menu 
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
