import React from 'react';
import { Coffee, MapPin, Phone, Clock, Mail, ChevronUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-stone-200/40 dark:bg-[#040406] text-stone-600 dark:text-gray-400 py-16 border-t border-stone-200 dark:border-white/5 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Col 1: About/Logo */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-amber-500/10 rounded-xl border border-amber-500/30">
                <Coffee className="h-5 w-5 text-amber-600 dark:text-amber-500" />
              </div>
              <span className="font-serif text-xl font-bold tracking-wide text-gradient">
                Antigravity <span className="text-amber-600 dark:text-amber-500 font-sans text-sm font-light tracking-widest ml-1">COFFEE</span>
              </span>
            </div>
            <p className="text-sm text-stone-500 dark:text-gray-500 font-light leading-relaxed">
              {t('footer.about')}
            </p>
          </div>

          {/* Col 2: Contact Info */}
          <div className="space-y-4">
            <h4 className="text-stone-900 dark:text-white font-serif text-lg font-semibold">
              {t('footer.contact')}
            </h4>
            <ul className="space-y-3 text-sm font-light">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
                <span>123 Đường Tinh Vân, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-amber-600 dark:text-amber-500 shrink-0" />
                <a href="tel:0909123456" className="hover:text-amber-600 dark:hover:text-amber-500 transition-colors">0909 123 456</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-600 dark:text-amber-500 shrink-0" />
                <a href="mailto:info@antigravitycoffee.vn" className="hover:text-amber-600 dark:hover:text-amber-500 transition-colors">info@antigravitycoffee.vn</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Operating Hours */}
          <div className="space-y-4">
            <h4 className="text-stone-900 dark:text-white font-serif text-lg font-semibold">
              {t('footer.hours')}
            </h4>
            <div className="flex items-start space-x-3 text-sm font-light">
              <Clock className="h-5 w-5 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
              <div className="space-y-1 w-full">
                <div className="flex justify-between gap-6">
                  <span>{t('footer.weekdays')}</span>
                  <span className="text-stone-900 dark:text-white font-medium">07:00 - 22:30</span>
                </div>
                <div className="flex justify-between gap-6">
                  <span>{t('footer.weekends')}</span>
                  <span className="text-stone-900 dark:text-white font-medium">08:00 - 23:00</span>
                </div>
                <p className="text-xs text-amber-600 dark:text-amber-500/80 italic mt-2">
                  {t('footer.notes')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-stone-300 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 dark:text-gray-500 font-light gap-4">
          <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-amber-600 dark:hover:text-amber-500 transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-amber-600 dark:hover:text-amber-500 transition-colors">{t('footer.terms')}</a>
            
            {/* Scroll to Top */}
            <button
              onClick={scrollToTop}
              className="p-2 bg-stone-300/40 hover:bg-amber-500 hover:text-black dark:bg-white/5 dark:hover:bg-amber-500 dark:hover:text-black rounded-lg transition-all border border-stone-300 dark:border-white/5 hover:border-amber-500"
              aria-label="Cuộn lên đầu trang"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
