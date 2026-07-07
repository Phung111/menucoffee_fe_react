import React from 'react';
import { Coffee } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1600&auto=format&fit=crop&q=80')`,
        }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/80 via-black/85 to-[#f7f6f3] dark:to-[#060608] transition-all duration-300" />

      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full filter blur-[100px] animate-pulse-slow z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-600/10 rounded-full filter blur-[120px] animate-pulse-slow z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center">
        {/* Animated Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-badge mb-8">
          <Coffee className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <span className="text-xs uppercase tracking-widest font-semibold text-amber-800 dark:text-amber-200">
            {t('hero.badge')}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
          {t('hero.title').split(t('hero.titleAccent'))[0]}
          <span className="text-gradient-amber">{t('hero.titleAccent')}</span>
          {t('hero.title').split(t('hero.titleAccent'))[1]}
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-300 font-light max-w-3xl mx-auto mb-10 leading-relaxed">
          {t('hero.subtitle')}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl tracking-wider shadow-lg shadow-amber-500/20 hover:shadow-amber-600/30 hover:scale-105 transition-all duration-300 text-center uppercase text-sm"
          >
            {t('hero.btnMenu')}
          </a>
          <a
            href="#footer"
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl tracking-wider border border-white/20 hover:scale-105 transition-all duration-300 text-center uppercase text-sm"
          >
            {t('hero.btnContact')}
          </a>
        </div>

      </div>
    </section>
  );
}
