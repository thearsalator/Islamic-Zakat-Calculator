import React, { useState } from 'react';
import { X, HeartHandshake } from 'lucide-react';
import { formatCurrency } from '../utils/zakatCalculator';
import { TranslationBundle } from '../i18n/translations';

interface AsnafDistributorModalProps {
  isOpen: boolean;
  onClose: () => void;
  zakatDue: number;
  currencySymbol: string;
  t: TranslationBundle;
}

export const AsnafDistributorModal: React.FC<AsnafDistributorModalProps> = ({
  isOpen,
  onClose,
  zakatDue,
  currencySymbol,
  t,
}) => {
  const [allocations, setAllocations] = useState<Record<string, number>>({});

  if (!isOpen) return null;

  const totalAllocated: number = (Object.values(allocations) as number[]).reduce(
    (sum: number, val: number) => sum + (Number(val) || 0),
    0
  );

  const remainingToAllocate = Math.max(0, zakatDue - totalAllocated);

  const handleUpdate = (id: string, value: number) => {
    setAllocations((prev) => ({
      ...prev,
      [id]: Math.max(0, value),
    }));
  };

  const handleQuickDivideEqually = () => {
    if (zakatDue <= 0) return;
    const splitAmount = Math.round((zakatDue / 8) * 100) / 100;
    const newAlloc: Record<string, number> = {};
    t.asnafList.forEach((asnaf) => {
      newAlloc[asnaf.id] = splitAmount;
    });
    setAllocations(newAlloc);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white dark:bg-[#151013] w-full max-w-4xl rounded-2xl shadow-2xl border border-emerald-200 dark:border-[#4A1525] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-800 dark:from-[#26050F] dark:via-[#3B0718] dark:to-[#18050B] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-400 text-slate-950 shadow-xs shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                {t.asnafModalTitle}
              </h2>
              <p className="text-xs text-emerald-100/90 dark:text-rose-100/80">
                {t.asnafModalSubtitle}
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

        {/* Budget Bar */}
        <div className="px-5 py-4 bg-emerald-50/70 dark:bg-[#1E0C13] border-b border-emerald-200 dark:border-[#4A1525] flex flex-wrap items-center justify-between gap-4 text-xs">
          <div>
            <span className="text-slate-600 dark:text-stone-300 font-medium">
              {t.totalCalculatedZakat}{' '}
            </span>
            <span
              dir="ltr"
              className="text-sm font-bold text-slate-900 dark:text-white tabular-nums"
            >
              {formatCurrency(zakatDue, currencySymbol)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-slate-600 dark:text-stone-300 font-medium">
              {t.allocatedLabel}{' '}
            </span>
            <span
              dir="ltr"
              className="text-sm font-bold text-emerald-700 dark:text-emerald-300 tabular-nums"
            >
              {formatCurrency(totalAllocated, currencySymbol)}
            </span>
            <span className="text-slate-300 dark:text-stone-600">|</span>
            <span className="text-slate-600 dark:text-stone-300 font-medium">
              {t.remainingLabel}{' '}
            </span>
            <span
              dir="ltr"
              className={`text-sm font-bold tabular-nums ${
                remainingToAllocate > 0
                  ? 'text-amber-700 dark:text-amber-300'
                  : 'text-slate-600 dark:text-stone-300'
              }`}
            >
              {formatCurrency(remainingToAllocate, currencySymbol)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleQuickDivideEqually}
            className="px-3.5 py-2 rounded-lg bg-white dark:bg-[#120A0E] border border-emerald-300 dark:border-[#5C2034] text-emerald-900 dark:text-amber-200 hover:bg-emerald-50 dark:hover:bg-[#2C0E19] text-xs font-semibold cursor-pointer"
          >
            {t.splitEquallyBtn}
          </button>
        </div>

        {/* Recipients Grid */}
        <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {t.asnafList.map((asnaf, idx) => {
            const currentVal = allocations[asnaf.id] || 0;

            return (
              <div
                key={asnaf.id}
                className="p-4 rounded-xl bg-slate-50/70 dark:bg-[#191115] border border-emerald-200/80 dark:border-[#4A1525] flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-[#3A1020] text-emerald-900 dark:text-amber-300 text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {asnaf.nameEnglish}
                      </h3>
                    </div>
                    <span className="font-arabic text-base text-emerald-800 dark:text-amber-300 font-semibold">
                      {asnaf.nameArabic}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-stone-300 leading-relaxed">
                    {asnaf.description}
                  </p>

                  <div className="text-xs text-slate-600 dark:text-stone-300 bg-white dark:bg-[#120A0E] p-2.5 rounded-lg border border-slate-200 dark:border-[#3D1623]">
                    <strong>{t.examplesPrefix}</strong> {asnaf.modernExamples}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 dark:border-[#3D1623] flex items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-slate-700 dark:text-stone-200">
                    {t.allocateLabel}
                  </label>
                  <div
                    dir="ltr"
                    className="w-40 flex items-center bg-white dark:bg-[#10090C] rounded-lg border border-slate-300 dark:border-[#4E1B2B] focus-within:ring-2 focus-within:ring-emerald-600 dark:focus-within:ring-amber-400"
                  >
                    <span className="pl-2.5 pr-1 text-slate-400 font-semibold text-xs select-none shrink-0">
                      {currencySymbol}
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={currentVal || ''}
                      onChange={(e) =>
                        handleUpdate(asnaf.id, parseFloat(e.target.value) || 0)
                      }
                      placeholder="0.00"
                      className="w-full min-w-0 pr-2.5 py-1.5 text-xs bg-transparent text-slate-900 dark:text-white font-semibold tabular-nums focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 bg-emerald-50/70 dark:bg-[#1E0C13] border-t border-emerald-200 dark:border-[#4A1525] flex flex-wrap justify-between items-center gap-3 text-xs">
          <span className="text-slate-600 dark:text-stone-300">
            {t.asnafFooterNote}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 dark:bg-[#881337] dark:hover:bg-[#9F1239] text-white font-bold transition-colors cursor-pointer"
          >
            {t.donePlanningBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
