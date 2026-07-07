import React, { useState, useEffect } from 'react';
import { X, HelpCircle, Save, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function SettingsModal({ currentId, onSave, onReset, onClose }) {
  const { t } = useTranslation();
  const [sheetId, setSheetId] = useState(currentId);

  useEffect(() => {
    setSheetId(currentId);
  }, [currentId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(sheetId.trim());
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

        {/* Modal Panel */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative w-full max-w-lg rounded-2xl glass-modal z-10 p-6 md:p-8 shadow-2xl text-stone-900 dark:text-white"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-white/10 mb-6">
            <h3 className="text-xl font-serif font-bold flex items-center gap-2">
              {t('settings.title')}
            </h3>
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 dark:text-gray-400 hover:text-stone-900 dark:hover:text-white rounded-lg hover:bg-stone-100 dark:hover:bg-white/5 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-stone-700 dark:text-gray-300 mb-2">
                {t('settings.label')}
              </label>
              <input
                type="text"
                value={sheetId}
                onChange={(e) => setSheetId(e.target.value)}
                placeholder={t('settings.placeholder')}
                className="w-full px-4 py-3 bg-white dark:bg-[#0a0a0e]/60 border border-stone-200 dark:border-white/10 focus:border-amber-500 rounded-xl text-stone-900 dark:text-white placeholder-stone-400 dark:placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all font-mono text-sm shadow-sm dark:shadow-none"
                required
              />
              <p className="mt-2 text-xs text-stone-500 dark:text-gray-400 leading-relaxed flex items-start gap-1">
                <HelpCircle className="h-4 w-4 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
                <span>
                  {t('settings.helpText')}
                </span>
              </p>
            </div>

            {/* Instruction Link */}
            <div className="bg-amber-500/5 rounded-xl p-4 border border-amber-500/10 text-xs text-amber-800 dark:text-amber-300/90 leading-relaxed">
              {t('settings.guideText')}
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-stone-200 dark:border-white/10">
              <button
                type="button"
                onClick={() => {
                  onReset();
                  onClose();
                }}
                className="flex items-center space-x-1.5 px-4 py-2.5 bg-stone-100 hover:bg-stone-200 dark:bg-white/5 dark:hover:bg-white/10 text-stone-700 dark:text-gray-300 text-xs font-semibold uppercase tracking-wider rounded-lg border border-stone-200 dark:border-white/5 transition-all"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{t('settings.defaultBtn')}</span>
              </button>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 bg-transparent text-stone-500 dark:text-gray-400 hover:text-stone-900 dark:hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  {t('settings.cancelBtn')}
                </button>
                <button
                  type="submit"
                  className="flex items-center space-x-1.5 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded-lg transition-all"
                >
                  <Save className="h-4 w-4" />
                  <span>{t('settings.saveBtn')}</span>
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
