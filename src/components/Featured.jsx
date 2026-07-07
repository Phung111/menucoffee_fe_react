import React from 'react';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function Featured({ items, onSelectItem }) {
  const { t } = useTranslation();
  
  // Filter popular and available items
  const featuredItems = items.filter(item => item.isPopular && item.isAvailable);

  if (featuredItems.length === 0) return null;

  const formatPrice = (price) => {
    if (typeof price === 'number') {
      return price.toLocaleString('vi-VN') + ' ₫';
    }
    return price;
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="featured" className="py-24 bg-stone-100 dark:bg-[#0a0a0e] relative overflow-hidden transition-colors duration-300">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full filter blur-[80px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 text-amber-600 dark:text-amber-500 mb-3">
            <Sparkles className="h-5 w-5" />
            <span className="text-xs uppercase tracking-widest font-semibold font-sans">
              {t('featured.badge')}
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-stone-900 dark:text-white tracking-tight">
            {t('featured.title').split('Signature')[0]}
            <span className="text-gradient-amber">Signature</span>
            {t('featured.title').split('Signature')[1]}
          </h2>
          <p className="mt-4 text-stone-600 dark:text-gray-400 font-light max-w-2xl mx-auto">
            {t('featured.subtitle')}
          </p>
        </div>

        {/* Featured Items Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {featuredItems.slice(0, 3).map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              onClick={() => onSelectItem(item)}
              className="group cursor-pointer rounded-2xl overflow-hidden glass-card transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-stone-200/40 dark:from-[#0a0a0e]/80 via-transparent to-transparent z-10" />
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-amber-500 text-black text-[10px] font-bold tracking-widest rounded-full uppercase shadow-md">
                  Signature
                </span>
              </div>

              {/* Info Container */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-xl font-semibold text-stone-900 dark:text-white font-serif group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-200">
                    {item.name}
                  </h3>
                  <span className="text-lg font-bold text-amber-600 dark:text-amber-400 whitespace-nowrap">
                    {formatPrice(item.price)}
                  </span>
                </div>
                <p className="text-sm text-stone-600 dark:text-gray-400 font-light line-clamp-2 leading-relaxed flex-grow">
                  {item.description}
                </p>
                <div className="mt-6 pt-4 border-t border-stone-200 dark:border-white/5 flex items-center text-xs text-amber-600 dark:text-amber-500 font-semibold group-hover:underline">
                  {t('featured.viewDetail')} &rarr;
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
