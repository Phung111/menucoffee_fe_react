import React from 'react';
import { Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function DrinkCard({ item, onClick }) {
  const { t } = useTranslation();

  const formatPrice = (price) => {
    if (typeof price === 'number') {
      return price.toLocaleString('vi-VN') + ' ₫';
    }
    return price;
  };

  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer rounded-2xl overflow-hidden glass-card transition-all duration-300 flex flex-col h-full ${
        !item.isAvailable ? 'opacity-60 saturate-50' : 'hover:-translate-y-1.5'
      }`}
    >
      {/* Image Section */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200 dark:bg-zinc-900">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Labels Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 z-10" />
        
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-20">
          {item.isPopular && (
            <span className="flex items-center gap-1 px-2.5 py-0.5 bg-amber-500 text-black text-[9px] font-bold uppercase tracking-wider rounded-md shadow-md">
              <Sparkles className="h-3 w-3" />
              {t('card.hot')}
            </span>
          )}
          {!item.isAvailable && (
            <span className="px-2.5 py-0.5 bg-red-600 text-white text-[9px] font-bold uppercase tracking-wider rounded-md shadow-md">
              {t('card.outOfStock')}
            </span>
          )}
        </div>
      </div>

      {/* Info Section */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h4 className="text-lg font-serif font-semibold text-stone-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-200 line-clamp-1">
            {item.name}
          </h4>
          <span className="text-base font-bold text-amber-600 dark:text-amber-400 whitespace-nowrap">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="text-xs text-stone-600 dark:text-gray-400 font-light line-clamp-2 leading-relaxed flex-grow">
          {item.description}
        </p>
        
        {/* Category tag */}
        <div className="mt-4 pt-3 border-t border-stone-200 dark:border-white/5 flex items-center justify-between">
          <span className="text-[10px] text-stone-500 dark:text-zinc-500 uppercase tracking-wider font-semibold">
            {item.category}
          </span>
          <span className="text-[10px] text-amber-600 dark:text-amber-500 font-medium group-hover:text-amber-500 transition-colors">
            {t('menu.detail')} &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}
