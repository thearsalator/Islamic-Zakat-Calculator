import React, { useState } from 'react';
import {
  CheckCircle2,
  Info,
  ChevronDown,
  AlertCircle,
  Edit3,
} from 'lucide-react';
import { FieldDetailCopy, TranslationBundle } from '../i18n/translations';
import { formatCurrency } from '../utils/zakatCalculator';

interface SubSectionFieldProps {
  fieldKey: string;
  icon: React.ReactNode;
  copy: FieldDetailCopy;
  isExempt?: boolean;
  rawValue: string;
  numericValue: number;
  onChangeRaw: (raw: string) => void;
  isConfirmed: boolean;
  onConfirm: () => void;
  onEdit: () => void;
  errorMsg?: string;
  currencySymbol: string;
  t: TranslationBundle;
  helperNote?: string;
  isFullWidth?: boolean;
}

export const SubSectionField: React.FC<SubSectionFieldProps> = ({
  fieldKey,
  icon,
  copy,
  isExempt = false,
  rawValue,
  numericValue,
  onChangeRaw,
  isConfirmed,
  onConfirm,
  onEdit,
  errorMsg,
  currencySymbol,
  t,
  helperNote,
  isFullWidth = false,
}) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div
      id={`box-${fieldKey}`}
      className={`p-4 rounded-xl border transition-colors ${
        isFullWidth ? 'md:col-span-2' : ''
      } ${
        errorMsg
          ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-400 dark:border-rose-700'
          : isConfirmed
          ? 'bg-emerald-50/60 dark:bg-[#230B14] border-emerald-300 dark:border-[#7A1D3B]'
          : isExempt
          ? 'bg-emerald-50/30 dark:bg-[#190D12] border-emerald-200/80 dark:border-[#4A1A29]'
          : 'bg-slate-50/70 dark:bg-[#191115] border-slate-200 dark:border-[#3D1623]'
      }`}
    >
      {/* Header Row: Title + Requirement Label + More Details Button */}
      <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
        <div className="flex items-start gap-2 min-w-0">
          <span className="mt-0.5 shrink-0 text-emerald-700 dark:text-amber-300">
            {icon}
          </span>
          <div className="min-w-0">
            <label
              htmlFor={`field-${fieldKey}`}
              className="block text-sm font-bold text-slate-900 dark:text-stone-100 leading-snug"
            >
              {copy.title}
            </label>
            <div className="text-xs mt-0.5 font-medium">
              {isExempt ? (
                <span className="text-emerald-700 dark:text-emerald-300">
                  {t.exemptOptionalBadge}
                </span>
              ) : (
                <span className="text-slate-600 dark:text-rose-200/80">
                  {t.compulsoryBadge}
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#26121A] text-emerald-800 dark:text-amber-200 border border-emerald-200 dark:border-[#5C2034] hover:bg-emerald-50 dark:hover:bg-[#341622] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <Info className="w-3.5 h-3.5" />
          <span>{showDetails ? t.hideDetails : t.moreDetails}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform ${
              showDetails ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Short Plain Description */}
      <p className="text-xs text-slate-600 dark:text-stone-300 mb-3 leading-relaxed">
        {copy.shortDesc}
      </p>

      {/* Expandable More Details Drawer */}
      {showDetails && (
        <div className="mb-3.5 p-3.5 rounded-lg bg-white dark:bg-[#120A0E] border border-emerald-200 dark:border-[#591E32] text-xs space-y-2 text-slate-700 dark:text-stone-200 leading-relaxed">
          <div>
            <span className="font-bold text-emerald-900 dark:text-amber-300">
              {t.whatItMeansLabel}{' '}
            </span>
            <span>{copy.whatIsIt}</span>
          </div>
          <div>
            <span className="font-bold text-emerald-900 dark:text-amber-300">
              {t.islamicRulingLabel}{' '}
            </span>
            <span>{copy.islamicRuling}</span>
          </div>
          {copy.example && (
            <div className="text-slate-600 dark:text-stone-300 pt-1 border-t border-slate-100 dark:border-[#33131E]">
              <span className="font-semibold text-slate-800 dark:text-stone-100">
                {t.exampleLabel}{' '}
              </span>
              <span>{copy.example}</span>
            </div>
          )}
        </div>
      )}

      {/* Money Input + Sub-section Confirm Button */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <div
          dir="ltr"
          className={`flex-1 flex items-center rounded-lg border transition-colors focus-within:ring-2 ${
            errorMsg
              ? 'bg-white dark:bg-[#10090C] border-rose-500 focus-within:ring-rose-500'
              : isConfirmed
              ? 'bg-white dark:bg-[#12090D] border-emerald-500 dark:border-[#8C2245] focus-within:ring-emerald-600 dark:focus-within:ring-amber-400'
              : 'bg-white dark:bg-[#10090C] border-slate-300 dark:border-[#4E1B2B] focus-within:ring-emerald-600 dark:focus-within:ring-amber-400'
          }`}
        >
          <span className="pl-3 pr-1.5 text-slate-500 dark:text-stone-400 font-semibold text-sm select-none shrink-0">
            {currencySymbol}
          </span>
          <input
            id={`field-${fieldKey}`}
            type="number"
            min="0"
            step="any"
            value={rawValue}
            onChange={(e) => onChangeRaw(e.target.value)}
            placeholder={isExempt ? t.optionalPlaceholder : t.compulsoryPlaceholder}
            className="w-full min-w-0 pr-3 py-2.5 text-sm bg-transparent font-semibold tabular-nums text-slate-900 dark:text-white focus:outline-none"
          />
        </div>

        {isConfirmed ? (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold bg-emerald-100 dark:bg-[#3A1020] text-emerald-900 dark:text-amber-200 border border-emerald-300 dark:border-[#7A203E] hover:bg-emerald-200 dark:hover:bg-[#4B1429] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-amber-300" />
            <span dir="ltr" className="tabular-nums">
              {t.confirmedLabel} ({formatCurrency(numericValue, currencySymbol)})
            </span>
            <Edit3 className="w-3.5 h-3.5 opacity-75 ms-1" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold bg-emerald-700 hover:bg-emerald-800 dark:bg-[#7A1230] dark:hover:bg-[#94173B] text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{t.confirmBtn}</span>
          </button>
        )}
      </div>

      {/* Helper Note or Validation Error */}
      {errorMsg ? (
        <p className="mt-2 text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{errorMsg}</span>
        </p>
      ) : helperNote ? (
        <p className="mt-2 text-xs font-medium text-emerald-800 dark:text-emerald-300">
          {helperNote}
        </p>
      ) : null}
    </div>
  );
};
