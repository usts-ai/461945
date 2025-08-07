import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: "Le Restaurant",
      links: ["Notre Histoire", "L'Équipe", "Nos Valeurs", "Recrutement"]
    },
    {
      title: "Informations",
      links: ["Horaires d'ouverture", "Comment venir", "Réservation de groupe", "Privatisation"]
    },
    {
      title: "Légal",
      links: ["Mentions légales", "Politique de confidentialité", "CGV", "Plan du site"]
    }
  ];

  const socialIcons = [
    { icon: <FaFacebookF />, label: "Facebook" },
    { icon: <FaInstagram />, label: "Instagram" },
    { icon: <FaTwitter />, label: "Twitter" },
    { icon: <FaYoutube />, label: "Youtube" }
  ];

  // Animations variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-4 text-[#FF6F00]">Le Gourmand</h3>
            <p className="mb-4 text-gray-300">
              Une expérience culinaire unique qui éveille vos sens et vous transporte dans un voyage gastronomique inoubliable.
            </p>
            <div className="flex space-x-4 mt-6">
              {socialIcons.map((item, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#FF6F00] transition-colors duration-300"
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={item.label}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {footerLinks.map((section, sectionIndex) => (
            <motion.div key={sectionIndex} variants={itemVariants}>
              <h3 className="text-lg font-bold mb-4 text-[#FF6F00]">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <motion.li key={linkIndex}>
                    <a 
                      href="#" 
                      className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center"
                      whileHover={{ x: 5, color: "#FF6F00" }}
                    >
                      <motion.span 
                        className="mr-2 text-[#FF6F00]" 
                        initial={{ opacity: 0, scale: 0 }}
                        whileHover={{ opacity: 1, scale: 1 }}
                      >
                        &gt;
                      </motion.span>
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="border-t border-gray-800 pt-8 mt-8 text-center text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p>
            © {new Date().getFullYear()} Le Gourmand. Tous droits réservés. 
            <span className="block md:inline md:ml-2">
              Développé avec passion pour une expérience gastronomique inoubliable.
            </span>
          </p>
          
          <motion.div 
            className="mt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            viewport={{ once: true }}
          >
            <a href="#" className="hover:text-[#FF6F00] mx-2 transition-colors">Mentions légales</a>
            <span className="mx-2">|</span>
            <a href="#" className="hover:text-[#FF6F00] mx-2 transition-colors">Politique de confidentialité</a>
            <span className="mx-2">|</span>
            <a href="#" className="hover:text-[#FF6F00] mx-2 transition-colors">Plan du site</a>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
