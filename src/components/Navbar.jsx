import React from 'react';
import { Coffee, Settings, Sun, Moon, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Navbar({ onOpenSettings, isDark, onToggleTheme, onToggleLang, currentLang }) {
  const { t } = useTranslation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="p-2.5 bg-amber-500/10 rounded-xl border border-amber-500/30">
              <Coffee className="h-6 w-6 text-amber-600 dark:text-amber-500" />
            </div>
            <span className="font-serif text-2xl font-bold tracking-wide text-gradient">
              Antigravity <span className="text-amber-600 dark:text-amber-500 font-sans text-lg font-light tracking-widest ml-1">COFFEE</span>
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#hero" className="text-stone-600 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-500 text-sm font-medium tracking-wider transition-colors duration-200 uppercase">
              {t('nav.home')}
            </a>
            <a href="#featured" className="text-stone-600 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-500 text-sm font-medium tracking-wider transition-colors duration-200 uppercase">
              {t('nav.signature')}
            </a>
            <a href="#menu" className="text-stone-600 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-500 text-sm font-medium tracking-wider transition-colors duration-200 uppercase">
              {t('nav.menu')}
            </a>
            <a href="#footer" className="text-stone-600 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-500 text-sm font-medium tracking-wider transition-colors duration-200 uppercase">
              {t('nav.contact')}
            </a>
          </div>

          {/* Control Panel: Language, Theme, Config & Socials */}
          <div className="flex items-center space-x-3">
            {/* Language Switcher */}
            <button
              onClick={onToggleLang}
              className="p-2 text-stone-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-500 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-all duration-200 flex items-center gap-1 text-xs font-bold uppercase"
              title={currentLang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
            >
              <Globe className="h-4.5 w-4.5" />
              <span>{currentLang === 'vi' ? 'EN' : 'VI'}</span>
            </button>

            {/* Theme Switcher */}
            <button
              onClick={onToggleTheme}
              className="p-2 text-stone-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-500 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-all duration-200"
              title={isDark ? 'Switch to Light Theme' : 'Chuyển sang Chế độ Tối'}
            >
              {isDark ? <Sun className="h-4.5 w-4.5 text-amber-400" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            {/* Settings Button */}
            <button
              onClick={onOpenSettings}
              className="flex items-center space-x-1 px-2.5 py-1.5 bg-amber-500/10 hover:bg-amber-500 hover:text-black text-amber-600 dark:text-amber-500 text-xs font-semibold uppercase tracking-wider rounded-lg border border-amber-500/30 hover:border-amber-500 transition-all duration-300"
            >
              <Settings className="h-4 w-4 animate-spin-slow" />
              <span className="hidden sm:inline ml-0.5">{t('nav.config')}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
