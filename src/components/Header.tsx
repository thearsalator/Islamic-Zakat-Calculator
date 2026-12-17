import React from 'react';
import {
  BookOpen,
  Scale,
  RefreshCw,
  Languages,
  Sun,
  Moon,
} from 'lucide-react';
import { Language, ThemeMode } from '../types';
import { TranslationBundle } from '../i18n/translations';

interface HeaderProps {
  language: Language;
  onToggleLanguage: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenTeachings: () => void;
  onReset: () => void;
  t: TranslationBundle;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onToggleLanguage,
  theme,
  onToggleTheme,
  onOpenTeachings,
  onReset,
  t,
}) => {
  return (
    <header className="bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-800 dark:from-[#1A040A] dark:via-[#360715] dark:to-[#1F050D] text-white border-b border-emerald-700/60 dark:border-[#5C152B] shadow-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Brand & Bismillah */}
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-400 text-slate-950 shadow-sm shrink-0">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <div className="font-arabic text-sm sm:text-base text-amber-300 font-semibold mb-0.5">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {t.appTitle}
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100/90 dark:text-rose-100/80">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          {/* Simple, Accessible Global Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Language Switcher: English / Urdu */}
            <button
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white text-emerald-950 dark:bg-amber-400 dark:text-slate-950 hover:bg-emerald-50 dark:hover:bg-amber-300 text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
              title="Switch language between English and Urdu"
            >
              <Languages className="w-4 h-4" />
              <span>{language === 'en' ? 'اردو' : 'English'}</span>
            </button>

            {/* Theme Switcher: Bright (Green & White) / Dark (Burgundy & Black) */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-800/90 hover:bg-emerald-700 dark:bg-[#4F0E22] dark:hover:bg-[#66132C] text-white text-xs sm:text-sm font-semibold border border-emerald-500/40 dark:border-[#80203E] transition-colors cursor-pointer whitespace-nowrap"
              title="Switch between Bright (Green & White) and Dark (Burgundy & Black) theme"
            >
              {theme === 'bright' ? (
                <>
                  <Moon className="w-4 h-4 text-amber-300" />
                  <span>{t.themeDarkLabel}</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-amber-300" />
                  <span>{t.themeBrightLabel}</span>
                </>
              )}
            </button>

            {/* Quran & Hadith Guide */}
            <button
              type="button"
              onClick={onOpenTeachings}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-950/60 hover:bg-emerald-950/90 dark:bg-black/40 dark:hover:bg-black/60 text-emerald-100 dark:text-rose-100 text-xs sm:text-sm font-medium border border-emerald-600/40 dark:border-[#6E1A33] transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-amber-300" />
              <span>{t.teachingsBtn}</span>
            </button>

            {/* Reset */}
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-emerald-200 dark:text-rose-200 hover:text-white hover:bg-emerald-950/40 dark:hover:bg-black/40 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
              title={t.resetBtn}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t.resetBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
