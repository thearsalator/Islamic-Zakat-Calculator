import React from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Printer,
  HeartHandshake,
  ArrowRight,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import { CategoryBreakdown, CalendarType } from '../types';
import { formatCurrency } from '../utils/zakatCalculator';
import { TranslationBundle } from '../i18n/translations';

interface ResultsSummaryProps {
  breakdown: CategoryBreakdown;
  currencySymbol: string;
  calendarType: CalendarType;
  filledItemsCount: number;
  confirmedFilledCount: number;
  unconfirmedFilledCount: number;
  printError?: string;
  onJumpToMissing: () => void;
  onOpenAsnaf: () => void;
  onPrintReceipt: () => void;
  t: TranslationBundle;
}

export const ResultsSummary: React.FC<ResultsSummaryProps> = ({
  breakdown,
  currencySymbol,
  calendarType,
  filledItemsCount,
  confirmedFilledCount,
  unconfirmedFilledCount,
  printError,
  onJumpToMissing,
  onOpenAsnaf,
  onPrintReceipt,
  t,
}) => {
  const isEligible = breakdown.isEligibleForZakat > 0;
  const percentageToNisab =
    breakdown.nisabThreshold > 0
      ? Math.min(
          100,
          Math.round((breakdown.netZakatableWealth / breakdown.nisabThreshold) * 100)
        )
      : 0;

  return (
    <aside className="space-y-5">
      {/* Primary Calculation Card */}
      <div className="bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 dark:from-[#2B0612] dark:via-[#1C050C] dark:to-[#100609] text-white rounded-2xl border border-emerald-700/60 dark:border-[#631930] shadow-lg p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-emerald-800/80 dark:border-[#521528] pb-3 mb-4">
          <span className="text-xs font-bold text-emerald-200 dark:text-amber-300">
            {t.summaryHeader}
          </span>
          <span
            dir="ltr"
            className="text-xs text-emerald-100 dark:text-rose-100 font-semibold tabular-nums"
          >
            {calendarType === 'solar' ? '2.577%' : '2.50%'}
          </span>
        </div>

        {/* Main Zakat Due Highlight */}
        <div className="space-y-1.5 mb-5">
          <div className="text-xs text-emerald-100/90 dark:text-rose-100/80 font-medium">
            {t.totalZakatPayable}:
          </div>
          <div
            dir="ltr"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-amber-300 tabular-nums"
          >
            {formatCurrency(breakdown.zakatDue, currencySymbol)}
          </div>
          <p className="text-xs text-emerald-200/80 dark:text-stone-300 leading-relaxed pt-0.5">
            {t.confirmedOnlyNotice}
          </p>
          <div className="text-xs pt-1">
            {isEligible ? (
              <span className="text-emerald-200 dark:text-emerald-300 flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{t.summaryEligibleText}</span>
              </span>
            ) : (
              <span className="text-amber-200/90 flex items-start gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span>{t.summaryBelowText}</span>
              </span>
            )}
          </div>
        </div>

        {/* Financial Breakdown Table */}
        <div className="space-y-2.5 py-3.5 border-y border-emerald-800/70 dark:border-[#521528] text-xs">
          <div className="flex justify-between items-center text-emerald-100 dark:text-stone-200">
            <span>{t.grossAssetsLabel}:</span>
            <span dir="ltr" className="font-semibold text-white tabular-nums">
              {formatCurrency(breakdown.grossAssets, currencySymbol)}
            </span>
          </div>

          <div className="flex justify-between items-center text-rose-200">
            <span>{t.lessLiabilitiesLabel}:</span>
            <span dir="ltr" className="font-semibold tabular-nums">
              -{formatCurrency(breakdown.totalLiabilities, currencySymbol)}
            </span>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-emerald-800/50 dark:border-[#421020] font-bold">
            <span className="text-white">{t.netWealthLabel}:</span>
            <span dir="ltr" className="text-white text-sm tabular-nums">
              {formatCurrency(breakdown.netZakatableWealth, currencySymbol)}
            </span>
          </div>

          <div className="flex justify-between items-center text-emerald-200/80 dark:text-stone-300 pt-1">
            <span>{t.nisabBenchmarkLabel}:</span>
            <span dir="ltr" className="tabular-nums">
              {formatCurrency(breakdown.nisabThreshold, currencySymbol)}
            </span>
          </div>
        </div>

        {/* Nisab Progress & Confirmation Status */}
        <div className="mt-4 space-y-2.5">
          <div className="flex justify-between text-xs text-emerald-200 dark:text-stone-300">
            <span>{t.nisabMeterLabel}:</span>
            <span dir="ltr" className="font-semibold tabular-nums">
              {percentageToNisab}%
            </span>
          </div>
          <div className="w-full bg-emerald-950/90 dark:bg-black/50 rounded-full h-2 overflow-hidden border border-emerald-800 dark:border-[#5C172D]">
            <div
              className={`h-full transition-all duration-300 ${
                isEligible ? 'bg-amber-400' : 'bg-emerald-500 dark:bg-[#9F1239]'
              }`}
              style={{ width: `${percentageToNisab}%` }}
            />
          </div>

          <div className="flex justify-between items-center text-xs text-emerald-200 dark:text-amber-200/90 pt-1">
            <span>{t.itemsConfirmedLabel}:</span>
            <span
              dir="ltr"
              className={`font-bold tabular-nums ${
                unconfirmedFilledCount > 0 ? 'text-amber-300' : ''
              }`}
            >
              {filledItemsCount > 0
                ? `${confirmedFilledCount} / ${filledItemsCount}`
                : '0'}
            </span>
          </div>
        </div>

        {/* Print Validation Alert */}
        {printError && (
          <div className="mt-4 p-3 rounded-xl bg-rose-950/80 border border-rose-500/70 text-xs text-rose-100 space-y-2">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
              <span>{printError}</span>
            </div>
            <button
              type="button"
              onClick={onJumpToMissing}
              className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-bold underline underline-offset-2 cursor-pointer"
            >
              <span>{t.jumpToMissingBtn}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-5 space-y-2.5">
          {isEligible && (
            <button
              type="button"
              onClick={onOpenAsnaf}
              className="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>{t.allocateAsnafBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={onPrintReceipt}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-800/80 hover:bg-emerald-700 dark:bg-[#4E0E22] dark:hover:bg-[#66132C] text-white text-xs font-semibold border border-emerald-600/60 dark:border-[#7D1D3B] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-amber-300" />
            <span>{t.printSummaryBtn}</span>
          </button>
        </div>
      </div>

      {/* Category Breakdown Card */}
      <div className="bg-white dark:bg-[#151013] rounded-2xl border border-emerald-200/90 dark:border-[#4A1525] p-5 shadow-xs space-y-3.5 transition-colors">
        <h3 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-amber-300" />
          <span>{t.assetsBreakdownTitle}</span>
        </h3>

        <div className="space-y-2 text-xs">
          {[
            { label: t.breakdownCash, value: breakdown.cashTotal },
            { label: t.breakdownGold, value: breakdown.goldTotal },
            { label: t.breakdownSilver, value: breakdown.silverTotal },
            { label: t.breakdownProperty, value: breakdown.realEstateTotal },
            { label: t.breakdownBusiness, value: breakdown.businessTotal },
            { label: t.breakdownInvestments, value: breakdown.investmentsTotal },
          ].map((row, i) => (
            <div
              key={i}
              className="flex justify-between items-center py-1.5 border-b border-slate-100 dark:border-[#33131E] last:border-b-0"
            >
              <span className="text-slate-600 dark:text-stone-300">{row.label}:</span>
              <span
                dir="ltr"
                className="font-bold text-slate-900 dark:text-white tabular-nums"
              >
                {formatCurrency(row.value, currencySymbol)}
              </span>
            </div>
          ))}
        </div>

        {/* Spiritual Verse */}
        <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-[#1F0B12] border border-emerald-200/80 dark:border-[#4A1525] text-xs text-slate-700 dark:text-stone-200">
          <p className="italic leading-relaxed">{t.summaryVerseText}</p>
          <span className="block not-italic text-emerald-800 dark:text-amber-300 font-bold mt-1">
            — {t.summaryVerseRef}
          </span>
        </div>
      </div>
    </aside>
  );
};
