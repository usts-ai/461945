import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const menuItems = ['Accueil', 'Menu', 'Réservation', 'À propos', 'Blog', 'Contact'];

  return (
    <motion.header 
      ref={ref}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div
          className="flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h1 className={`text-2xl md:text-3xl font-bold ${isScrolled ? 'text-[#FF6F00]' : 'text-white'}`}>
            Le Gourmand
          </h1>
        </motion.div>

        {/* Navigation pour desktop */}
        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            {menuItems.map((item, index) => (
              <motion.li 
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.4 }}
                className="relative"
              >
                <a 
                  href={`#${item.toLowerCase()}`} 
                  className={`font-medium text-lg hover:text-[#FF6F00] transition-colors ${
                    isScrolled ? 'text-gray-800' : 'text-white'
                  }`}
                >
                  {item}
                  <motion.span 
                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF6F00]"
                    initial={{ width: "0%" }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>

        {/* Bouton de menu pour mobile */}
        <div className="md:hidden">
          <button 
            className={`text-2xl ${isScrolled ? 'text-gray-800' : 'text-white'}`}
            aria-label="Menu"
          >
            ☰
          </button>
        </div>

        {/* Bouton de réservation */}
        <motion.button
          className={`hidden md:block px-6 py-2 rounded-full text-white font-medium 
          ${isScrolled ? 'bg-[#FF6F00] hover:bg-[#E65100]' : 'bg-[#FF6F00] hover:bg-[#E65100]'}`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Réserver une table
        </motion.button>
      </div>
    </motion.header>
  );
};

export default Header;
