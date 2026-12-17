import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';

interface FaqAccordionProps {
  t: TranslationBundle;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ t }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white dark:bg-[#151013] rounded-2xl border border-emerald-200/90 dark:border-[#4A1525] p-5 sm:p-6 shadow-xs space-y-4 transition-colors">
      <div className="flex items-center gap-2 border-b border-emerald-100 dark:border-[#3D1623] pb-3">
        <HelpCircle className="w-5 h-5 text-emerald-700 dark:text-amber-300" />
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          {t.faqTitle}
        </h3>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-[#33131E]">
        {t.faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div key={idx} className="py-3">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-start flex items-center justify-between gap-4 font-semibold text-xs sm:text-sm text-slate-800 dark:text-stone-100 hover:text-emerald-800 dark:hover:text-amber-300 transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 text-emerald-700 dark:text-amber-300' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="mt-2.5 text-xs text-slate-700 dark:text-stone-200 space-y-2 leading-relaxed p-3.5 rounded-xl bg-emerald-50/50 dark:bg-[#1D0B12] border border-emerald-200/80 dark:border-[#4A1525]">
                  <p>{faq.answer}</p>
                  <span className="text-emerald-800 dark:text-amber-300 font-semibold block">
                    {t.faqSourceLabel} {faq.source}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
