import React, { useEffect } from 'react';
import { X, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function DrinkModal({ item, onClose }) {
  const { t } = useTranslation();

  // Prevent body scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!item) return null;

  const formatPrice = (price) => {
    if (typeof price === 'number') {
      return price.toLocaleString('vi-VN') + ' ₫';
    }
    return price;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/70 dark:bg-black/85 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-2xl rounded-2xl overflow-hidden glass-modal z-10 shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[550px]"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2 bg-black/40 hover:bg-amber-500 hover:text-black dark:bg-black/60 dark:hover:bg-amber-500 dark:hover:text-black text-white rounded-full transition-all duration-200"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Image Pane */}
          <div className="w-full md:w-1/2 relative min-h-[200px] md:min-h-full bg-zinc-900 dark:bg-zinc-950">
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/50 via-transparent to-transparent z-10" />
            
            {/* Badges */}
            <div className="absolute bottom-4 left-4 z-20 flex flex-col gap-1.5">
              {item.isPopular && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-500 text-black text-xs font-bold uppercase tracking-wider rounded-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  Signature
                </span>
              )}
              {!item.isAvailable && (
                <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold uppercase tracking-wider rounded-md">
                  {t('modal.outOfStock')}
                </span>
              )}
            </div>
          </div>

          {/* Info Pane */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto text-stone-900 dark:text-white">
            <div>
              {/* Category */}
              <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold uppercase tracking-widest block mb-2">
                {t('modal.category', { category: item.category })}
              </span>
              
              {/* Name */}
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4">
                {item.name}
              </h3>

              {/* Divider */}
              <div className="h-px bg-stone-200 dark:bg-white/10 w-16 mb-4" />

              {/* Description */}
              <p className="text-stone-600 dark:text-gray-300 text-sm font-light leading-relaxed mb-6">
                {item.description || "Hương vị nguyên bản, chế biến đặc biệt đem đến trải nghiệm ngon miệng nhất cho thực khách."}
              </p>
            </div>

            <div>
              {/* Price & Action */}
              <div className="flex items-center justify-between gap-4 mt-auto pt-6 border-t border-stone-200 dark:border-white/10">
                <div className="flex flex-col">
                  <span className="text-[10px] text-stone-500 dark:text-zinc-500 uppercase tracking-wider font-semibold">
                    {t('modal.retailPrice')}
                  </span>
                  <span className="text-2xl font-bold text-amber-600 dark:text-amber-400">{formatPrice(item.price)}</span>
                </div>

                {!item.isAvailable && (
                  <div className="flex items-center space-x-1.5 text-red-600 dark:text-red-500 text-xs font-semibold">
                    <AlertCircle className="h-4 w-4" />
                    <span>{t('modal.backLater')}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
