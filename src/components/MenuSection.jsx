import React, { useState, useMemo } from 'react';
import { Search, AlertCircle } from 'lucide-react';
import DrinkCard from './DrinkCard';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function MenuSection({ items, onSelectItem }) {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  // Extract unique categories dynamically from items list
  const categories = useMemo(() => {
    const list = new Set(items.map(item => item.category));
    // Check if we should translate 'Tất cả'
    const allLabel = t('menu.all');
    return [allLabel, ...Array.from(list)];
  }, [items, t]);

  // Filter items based on selected category & search query
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Map 'Tất cả' or localized 'All' to match
      const allLabel = t('menu.all');
      const matchesCategory = selectedCategory === allLabel || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [items, selectedCategory, searchTerm, t]);

  return (
    <section id="menu" className="py-24 bg-stone-50 dark:bg-[#060608] relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-stone-900 dark:text-white tracking-tight">
            {t('menu.title').split('Antigravity')[0]}
            <span className="text-gradient-amber">Antigravity</span>
            {t('menu.title').split('Antigravity')[1]}
          </h2>
          <p className="mt-4 text-stone-600 dark:text-gray-400 font-light max-w-2xl mx-auto">
            {t('menu.subtitle')}
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          {/* Search bar */}
          <div className="relative max-w-md w-full">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-400 dark:text-gray-500 h-5 w-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('menu.searchPlaceholder')}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-[#0a0a0e]/40 border border-stone-200 dark:border-white/5 focus:border-amber-500 dark:focus:border-amber-500 rounded-2xl text-stone-900 dark:text-white placeholder-stone-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all text-sm shadow-sm dark:shadow-none"
            />
          </div>

          {/* Categories Tab Bar */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-3 md:pb-0 scrollbar-none max-w-full">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-amber-500 text-black shadow-md shadow-amber-500/10'
                    : 'bg-white hover:bg-stone-100 dark:bg-white/5 dark:hover:bg-white/10 text-stone-600 dark:text-gray-300 border border-stone-200 dark:border-white/5 shadow-sm dark:shadow-none'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <AnimatePresence mode="wait">
          {filteredItems.length > 0 ? (
            <motion.div
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {filteredItems.map((item, idx) => (
                <motion.div
                  layout
                  key={`${item.name}-${idx}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <DrinkCard
                    item={item}
                    onClick={() => onSelectItem(item)}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-white dark:bg-white/5 rounded-3xl border border-stone-200 dark:border-white/5 max-w-xl mx-auto flex flex-col items-center p-8 shadow-sm dark:shadow-none"
            >
              <AlertCircle className="h-10 w-10 text-amber-600 dark:text-amber-500/60 mb-4" />
              <h3 className="text-lg font-serif font-semibold text-stone-900 dark:text-white mb-2">
                {t('menu.emptyTitle')}
              </h3>
              <p className="text-sm text-stone-600 dark:text-gray-400 font-light max-w-sm">
                {t('menu.emptyDesc', { search: searchTerm })}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
