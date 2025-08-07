import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const ReservationSection: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const formFields = [
    { id: 'name', label: 'Nom et prénom', type: 'text', placeholder: 'Votre nom complet' },
    { id: 'email', label: 'Email', type: 'email', placeholder: 'votre@email.com' },
    { id: 'phone', label: 'Téléphone', type: 'tel', placeholder: 'Votre numéro de téléphone' },
    { id: 'date', label: 'Date', type: 'date', placeholder: '' },
    { id: 'time', label: 'Heure', type: 'time', placeholder: '' },
    { id: 'guests', label: 'Nombre de personnes', type: 'number', placeholder: '2' },
    { id: 'message', label: 'Message (optionnel)', type: 'textarea', placeholder: 'Demandes spéciales, allergies...' }
  ];

  return (
    <section id="reservation" className="py-20 relative" ref={ref}>
      {/* Background with parallax effect */}
      <div 
        className="absolute inset-0 z-0" 
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="absolute inset-0 bg-black opacity-70"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Réservez votre table</h2>
          <div className="w-20 h-1 bg-[#FF6F00] mx-auto mb-4"></div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Pour vivre une expérience culinaire inoubliable, réservez votre table en quelques clics.
            Notre équipe vous accueillera avec plaisir.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="bg-white rounded-lg shadow-xl overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="grid md:grid-cols-2">
              {/* Form column */}
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">Informations de réservation</h3>
                <form className="space-y-4">
                  {formFields.slice(0, 6).map((field, index) => (
                    <motion.div 
                      key={field.id} 
                      className="space-y-1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    >
                      <label 
                        htmlFor={field.id} 
                        className="block text-gray-700 font-medium"
                      >
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        id={field.id}
                        placeholder={field.placeholder}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF6F00] focus:border-transparent transition-colors"
                      />
                    </motion.div>
                  ))}

                  <motion.div 
                    className="space-y-1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                  >
                    <label 
                      htmlFor="message" 
                      className="block text-gray-700 font-medium"
                    >
                      Message (optionnel)
                    </label>
                    <textarea
                      id="message"
                      placeholder="Demandes spéciales, allergies..."
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF6F00] focus:border-transparent transition-colors"
                    ></textarea>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.6, delay: 1 }}
                  >
                    <motion.button
                      type="submit"
                      className="w-full bg-[#FF6F00] hover:bg-[#E65100] text-white font-medium py-3 px-4 rounded-md transition-colors duration-300 mt-6"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Confirmer ma réservation
                    </motion.button>
                  </motion.div>
                </form>
              </div>

              {/* Information column */}
              <div className="bg-gray-900 p-8 text-white">
                <h3 className="text-2xl font-semibold mb-6">Informations pratiques</h3>
                
                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <div>
                    <h4 className="text-lg font-medium text-[#FF6F00] mb-2">Horaires d'ouverture</h4>
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span>Lundi - Vendredi</span>
                        <span>12h00 - 14h30, 19h00 - 22h30</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Samedi</span>
                        <span>12h00 - 15h00, 19h00 - 23h00</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Dimanche</span>
                        <span>12h00 - 15h00, 19h00 - 22h00</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-medium text-[#FF6F00] mb-2">Contact</h4>
                    <p className="mb-1">Téléphone: 01 23 45 67 89</p>
                    <p>Email: contact@legourmand.fr</p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-medium text-[#FF6F00] mb-2">Adresse</h4>
                    <p className="mb-1">123 Avenue de la Gastronomie</p>
                    <p>75001 Paris, France</p>
                  </div>

                  <div className="pt-4">
                    <motion.div
                      className="h-40 bg-gray-800 rounded-md flex items-center justify-center"
                      whileHover={{ scale: 1.02 }}
                    >
                      <span className="text-gray-400">Carte interactive</span>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ReservationSection;
