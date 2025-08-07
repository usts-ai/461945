import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const testimonials = [
    {
      id: 1,
      name: 'Sophie Durand',
      role: 'Critique Culinaire',
      quote: 'Une explosion de saveurs en bouche ! Le Gourmand redéfinit l\'expérience gastronomique avec audace et créativité. Les plats sont non seulement délicieux mais aussi présentés comme de véritables œuvres d\'art.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 2,
      name: 'Thomas Martin',
      role: 'Client Fidèle',
      quote: 'Chaque visite au Gourmand est un moment de pur bonheur. Le service attentionné, l\'ambiance chaleureuse et bien sûr la cuisine exceptionnelle font de ce restaurant notre endroit préféré pour les occasions spéciales.',
      image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 3,
      name: 'Émilie Leclerc',
      role: 'Blogueuse Gastronomique',
      quote: 'Le Gourmand réussit le pari difficile de proposer une cuisine innovante tout en respectant les traditions culinaires françaises. Un équilibre parfait entre modernité et authenticité qui mérite le détour.',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 4,
      name: 'Alexandre Petit',
      role: 'Entrepreneur',
      quote: 'J\'ai organisé un dîner d\'affaires au Gourmand et mes clients étrangers ont été conquis. L\'équipe a su s\'adapter à nos demandes spécifiques et a contribué au succès de cette soirée professionnelle importante.',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Avis de nos clients</h2>
          <div className="w-20 h-1 bg-[#FF6F00] mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez ce que disent nos clients de leur expérience au Gourmand.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <motion.div 
                className="flex"
                animate={{ x: `${-activeIndex * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="min-w-full px-4"
                  >
                    <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg flex flex-col md:flex-row items-center">
                      <div className="md:w-1/3 mb-6 md:mb-0">
                        <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden mx-auto border-4 border-[#FF6F00]">
                          <img 
                            src={testimonial.image} 
                            alt={testimonial.name} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <div className="md:w-2/3 md:pl-8">
                        <div className="text-[#FF6F00] text-4xl font-serif mb-4">"</div>
                        <p className="text-gray-700 text-lg mb-6 italic">
                          {testimonial.quote}
                        </p>
                        <div>
                          <h4 className="text-xl font-bold text-gray-800">{testimonial.name}</h4>
                          <p className="text-gray-600">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Navigation buttons */}
            <motion.button
              className="absolute top-1/2 -left-4 md:-left-8 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-gray-800 hover:bg-gray-100 z-10"
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              aria-label="Témoignage précédent"
            >
              &#8592;
            </motion.button>
            <motion.button
              className="absolute top-1/2 -right-4 md:-right-8 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-gray-800 hover:bg-gray-100 z-10"
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              aria-label="Témoignage suivant"
            >
              &#8594;
            </motion.button>
          </div>

          {/* Dots indicator */}
          <motion.div 
            className="flex justify-center mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full mx-2 transition-colors duration-300 ${
                  index === activeIndex ? 'bg-[#FF6F00]' : 'bg-gray-300'
                }`}
                aria-label={`Aller au témoignage ${index + 1}`}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
