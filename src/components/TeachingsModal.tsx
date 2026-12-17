import React, { useState } from 'react';
import { X, BookOpen, Ban } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';

interface TeachingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: TranslationBundle;
}

export const TeachingsModal: React.FC<TeachingsModalProps> = ({
  isOpen,
  onClose,
  t,
}) => {
  const [activeFilter, setActiveFilter] = useState<
    'all' | 'Quran' | 'Hadith' | 'Fiqh' | 'ineligible'
  >('all');

  if (!isOpen) return null;

  const filteredReferences = t.references.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'Quran') return item.sourceType === 'Quran';
    if (activeFilter === 'Hadith') return item.sourceType === 'Hadith';
    if (activeFilter === 'Fiqh') return item.sourceType === 'Fiqh Consensus';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white dark:bg-[#151013] w-full max-w-4xl rounded-2xl shadow-2xl border border-emerald-200 dark:border-[#4A1525] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-800 dark:from-[#26050F] dark:via-[#3B0718] dark:to-[#18050B] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-400 text-slate-950 shadow-xs shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                {t.teachingsModalTitle}
              </h2>
              <p className="text-xs text-emerald-100/90 dark:text-rose-100/80">
                {t.teachingsModalSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-slate-200 hover:text-white p-2 rounded-lg bg-emerald-900/60 dark:bg-black/40 hover:bg-emerald-800 dark:hover:bg-black/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="px-5 py-3 bg-emerald-50/70 dark:bg-[#1E0C13] border-b border-emerald-200 dark:border-[#4A1525] flex flex-wrap gap-2 text-xs">
          {[
            { id: 'all', label: `${t.filterAll} (${t.references.length})` },
            { id: 'Quran', label: t.filterQuran },
            { id: 'Hadith', label: t.filterHadith },
            { id: 'Fiqh', label: t.filterFiqh },
            { id: 'ineligible', label: t.filterIneligible },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setActiveFilter(
                  tab.id as 'all' | 'Quran' | 'Hadith' | 'Fiqh' | 'ineligible'
                )
              }
              className={`px-3.5 py-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeFilter === tab.id
                  ? 'bg-emerald-700 dark:bg-[#881337] text-white shadow-2xs'
                  : 'bg-white dark:bg-[#120A0E] text-slate-700 dark:text-stone-200 hover:bg-emerald-100/60 dark:hover:bg-[#2C0E19] border border-emerald-200 dark:border-[#4E1B2B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          {activeFilter === 'ineligible' ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800">
                <div className="flex items-center gap-2 text-rose-900 dark:text-rose-200 font-bold text-sm mb-1">
                  <Ban className="w-5 h-5 text-rose-700 dark:text-rose-300" />
                  <span>{t.ineligibleTitle}</span>
                </div>
                <p className="text-xs text-rose-800 dark:text-rose-200/90">
                  {t.ineligibleDesc}
                </p>
              </div>

              <div className="space-y-2.5">
                {t.ineligibleList.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-[#191115] border border-slate-200 dark:border-[#3D1623] flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-full bg-rose-100 dark:bg-[#4E1023] text-rose-800 dark:text-rose-200 flex items-center justify-center font-bold text-xs shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-stone-100 leading-relaxed font-medium">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            filteredReferences.map((ref) => (
              <div
                key={ref.id}
                className="p-5 rounded-2xl bg-slate-50/70 dark:bg-[#191115] border border-emerald-200/80 dark:border-[#4A1525] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-[#3D1623] pb-2.5">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {ref.topic}
                  </h3>
                  <div className="text-xs text-emerald-800 dark:text-amber-300 font-semibold">
                    {ref.sourceType} · {ref.reference}
                  </div>
                </div>

                {ref.arabicText && (
                  <div
                    dir="rtl"
                    className="text-right py-2.5 px-4 rounded-xl bg-white dark:bg-[#120A0E] border border-emerald-100 dark:border-[#3D1623]"
                  >
                    <p className="font-arabic text-lg sm:text-xl leading-loose text-emerald-950 dark:text-amber-200">
                      {ref.arabicText}
                    </p>
                    {ref.transliteration && (
                      <p
                        dir="ltr"
                        className="text-xs text-slate-500 dark:text-stone-400 italic mt-1 text-left font-sans"
                      >
                        "{ref.transliteration}"
                      </p>
                    )}
                  </div>
                )}

                <div className="text-xs sm:text-sm text-slate-900 dark:text-stone-100 font-medium leading-relaxed bg-white dark:bg-[#120A0E] p-3.5 rounded-xl border border-emerald-100 dark:border-[#3D1623]">
                  <span className="font-bold text-emerald-900 dark:text-amber-300 block mb-0.5">
                    {t.translationLabel}
                  </span>
                  "{ref.translation}"
                </div>

                <div className="text-xs text-slate-600 dark:text-stone-300 leading-relaxed">
                  <strong className="text-slate-800 dark:text-stone-100">
                    {t.applicationLabel}{' '}
                  </strong>
                  {ref.explanation}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-emerald-50/70 dark:bg-[#1E0C13] border-t border-emerald-200 dark:border-[#4A1525] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 dark:bg-[#881337] dark:hover:bg-[#9F1239] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
