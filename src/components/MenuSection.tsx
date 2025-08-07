import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('entrées');
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: false
  });

  const categories = [
    { id: 'entrées', name: 'Entrées' },
    { id: 'plats', name: 'Plats' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'boissons', name: 'Boissons' },
  ];

  const menuItems = {
    entrées: [
      {
        id: 1,
        name: 'Foie gras maison',
        description: 'Foie gras mi-cuit, chutney de figues et pain brioché toasté',
        price: '18€',
        image: 'https://images.pexels.com/photos/5723354/pexels-photo-5723354.jpeg'
      },
      {
        id: 2,
        name: 'Salade gourmande',
        description: 'Mesclun de salade, tomates cerises, croûtons à l\'ail, copeaux de parmesan et vinaigrette balsamique',
        price: '14€',
        image: 'https://images.pexels.com/photos/1211887/pexels-photo-1211887.jpeg'
      },
      {
        id: 3,
        name: 'Velouté de saison',
        description: 'Velouté de légumes de saison, crème fraîche et herbes fraîches',
        price: '12€',
        image: 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg'
      }
    ],
    plats: [
      {
        id: 4,
        name: 'Filet de bœuf Rossini',
        description: 'Filet de bœuf, escalope de foie gras poêlée, sauce truffe et purée maison',
        price: '32€',
        image: 'https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg'
      },
      {
        id: 5,
        name: 'Risotto aux fruits de mer',
        description: 'Risotto crémeux aux crevettes, moules, calamars, et parmesan',
        price: '26€',
        image: 'https://images.pexels.com/photos/3296683/pexels-photo-3296683.jpeg'
      },
      {
        id: 6,
        name: 'Suprême de volaille',
        description: 'Suprême de volaille fermier, sauce aux morilles et légumes de saison',
        price: '24€',
        image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg'
      }
    ],
    desserts: [
      {
        id: 7,
        name: 'Assiette de fromages',
        description: 'Sélection de fromages affinés accompagnés de confiture de figues maison',
        price: '12€',
        image: 'https://images.pexels.com/photos/3566358/pexels-photo-3566358.jpeg'
      },
      {
        id: 8,
        name: 'Moelleux au chocolat',
        description: 'Moelleux au chocolat noir, cœur coulant et sa glace vanille',
        price: '10€',
        image: 'https://images.pexels.com/photos/132694/pexels-photo-132694.jpeg'
      },
      {
        id: 9,
        name: 'Crème brûlée',
        description: 'Crème brûlée à la vanille de Madagascar',
        price: '9€',
        image: 'https://images.pexels.com/photos/8280627/pexels-photo-8280627.jpeg'
      }
    ],
    boissons: [
      {
        id: 10,
        name: 'Sélection de vins',
        description: 'Notre sommelier vous propose une sélection de vins fins pour accompagner votre repas',
        price: 'à partir de 7€',
        image: 'https://images.pexels.com/photos/66636/pexels-photo-66636.jpeg'
      },
      {
        id: 11,
        name: 'Cocktails signature',
        description: 'Découvrez nos cocktails exclusifs créés par notre mixologue',
        price: 'à partir de 12€',
        image: 'https://images.pexels.com/photos/602750/pexels-photo-602750.jpeg'
      },
      {
        id: 12,
        name: 'Eaux et softs',
        description: 'Sélection d\'eaux minérales et de boissons non alcoolisées',
        price: 'à partir de 4€',
        image: 'https://images.pexels.com/photos/2775860/pexels-photo-2775860.jpeg'
      }
    ]
  };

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
    <section id="menu" className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Notre Carte</h2>
          <div className="w-20 h-1 bg-[#FF6F00] mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection de plats raffinés préparés par notre chef avec des ingrédients frais et de saison.
          </p>
        </motion.div>

        {/* Navigation du menu */}
        <div className="flex justify-center mb-12 flex-wrap">
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2 mx-2 mb-2 rounded-full transition-all duration-300 font-medium ${
                activeCategory === category.id 
                  ? 'bg-[#FF6F00] text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              initial={{ opacity: 0, y: -20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </div>

        {/* Affichage des plats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <motion.div
              key={item.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                  <span className="text-lg font-semibold text-[#FF6F00]">{item.price}</span>
                </div>
                <p className="text-gray-600">{item.description}</p>
                <motion.button
                  className="mt-4 text-[#FF6F00] font-medium flex items-center"
                  whileHover={{ x: 5 }}
                >
                  Commander <span className="ml-1">→</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <motion.button
            className="px-8 py-3 bg-[#FF6F00] hover:bg-[#E65100] text-white font-medium rounded-full text-lg transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir la carte complète
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
