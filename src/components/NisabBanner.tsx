import React, { useState } from 'react';
import {
  Info,
  CheckCircle2,
  HelpCircle,
  Coins,
  Scale,
  RefreshCw,
} from 'lucide-react';
import { NisabStandard, WeightUnit } from '../types';
import {
  CURRENCIES,
  GOLD_NISAB_GRAMS,
  SILVER_NISAB_GRAMS,
  TOLA_IN_GRAMS,
} from '../data/currencies';
import { formatCurrency } from '../utils/zakatCalculator';
import { TranslationBundle } from '../i18n/translations';
import { CurrencySelector } from './CurrencySelector';

interface NisabBannerProps {
  currency: string;
  onCurrencyChange: (code: string) => void;
  weightUnit: WeightUnit;
  onWeightUnitChange: (unit: WeightUnit) => void;
  nisabStandard: NisabStandard;
  onNisabStandardChange: (std: NisabStandard) => void;
  currencySymbol: string;
  goldPricePerGram: number;
  silverPricePerGram: number;
  isFetchingMetalPrices: boolean;
  onSyncOfficialPrices: () => void;
  netZakatableWealth: number;
  onLoadPreset: (preset: 'salaried' | 'business') => void;
  t: TranslationBundle;
}

export const NisabBanner: React.FC<NisabBannerProps> = ({
  currency,
  onCurrencyChange,
  weightUnit,
  onWeightUnitChange,
  nisabStandard,
  onNisabStandardChange,
  currencySymbol,
  goldPricePerGram,
  silverPricePerGram,
  isFetchingMetalPrices,
  onSyncOfficialPrices,
  netZakatableWealth,
  onLoadPreset,
  t,
}) => {
  const [showExplanation, setShowExplanation] = useState(false);

  const silverNisabValue = SILVER_NISAB_GRAMS * silverPricePerGram;
  const goldNisabValue = GOLD_NISAB_GRAMS * goldPricePerGram;

  const currentNisabThreshold =
    nisabStandard === 'silver' ? silverNisabValue : goldNisabValue;

  const isEligible =
    netZakatableWealth >= currentNisabThreshold && netZakatableWealth > 0;

  const silverNisabTolas = (SILVER_NISAB_GRAMS / TOLA_IN_GRAMS).toFixed(1);
  const goldNisabTolas = (GOLD_NISAB_GRAMS / TOLA_IN_GRAMS).toFixed(1);

  return (
    <section className="bg-white dark:bg-[#151013] rounded-2xl border border-emerald-200/90 dark:border-[#4A1525] shadow-xs transition-colors">
      {/* Friendly Quick Setup Row */}
      <div className="p-4 sm:p-5 bg-emerald-50/70 dark:bg-[#1E0C13] rounded-t-2xl border-b border-emerald-200/80 dark:border-[#4A1525] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          {/* Currency */}
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-xs font-bold text-emerald-950 dark:text-stone-200 flex items-center gap-1.5 whitespace-nowrap">
              <Coins className="w-4 h-4 text-emerald-700 dark:text-amber-300" />
              {t.currencyLabel}:
            </label>
            <CurrencySelector
              currencies={CURRENCIES}
              selectedCode={currency}
              onSelect={onCurrencyChange}
              searchPlaceholder={t.currencySearchPlaceholder}
              emptyText={t.noCurrencyMatch}
            />
          </div>

          {/* Weight Unit */}
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-emerald-950 dark:text-stone-200 flex items-center gap-1.5 whitespace-nowrap">
              <Scale className="w-4 h-4 text-emerald-700 dark:text-amber-300" />
              {t.weightUnitLabel}:
            </label>
            <div className="inline-flex rounded-lg bg-white dark:bg-[#10090C] p-1 border border-emerald-200 dark:border-[#5E1D31]">
              {([
                { id: 'grams', label: t.unitGrams },
                { id: 'tolas', label: t.unitTolas },
                { id: 'oz', label: t.unitOz },
              ] as { id: WeightUnit; label: string }[]).map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => onWeightUnitChange(u.id)}
                  className={`px-3 py-1.5 text-xs rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    weightUnit === u.id
                      ? 'bg-emerald-700 dark:bg-[#881337] text-white shadow-2xs'
                      : 'text-slate-700 dark:text-stone-300 hover:text-emerald-900 dark:hover:text-white'
                  }`}
                >
                  {u.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Example Presets */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-stone-300">
          <span className="font-medium">{t.examplesLabel}</span>
          <button
            type="button"
            onClick={() => onLoadPreset('salaried')}
            className="font-semibold text-emerald-800 dark:text-amber-300 hover:underline cursor-pointer whitespace-nowrap"
          >
            {t.exampleSalaried}
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onLoadPreset('business')}
            className="font-semibold text-emerald-800 dark:text-amber-300 hover:underline cursor-pointer whitespace-nowrap"
          >
            {t.exampleBusiness}
          </button>
        </div>
      </div>

      {/* Clear Nisab Status Row */}
      <div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-emerald-800 dark:text-amber-300">
              {t.nisabTitle}
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-stone-600">
              ·
            </span>
            <span className="text-xs text-slate-600 dark:text-stone-300">
              {nisabStandard === 'silver' ? t.nisabSilverLabel : t.nisabGoldLabel}
            </span>
            <button
              type="button"
              onClick={() => setShowExplanation(!showExplanation)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-amber-300 hover:underline cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{t.nisabWhyBtn}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-baseline gap-2.5">
            <span
              dir="ltr"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-emerald-950 dark:text-white tabular-nums"
            >
              {formatCurrency(currentNisabThreshold, currencySymbol)}
            </span>
            <span className="text-xs text-slate-500 dark:text-stone-400">
              {t.nisabQualifyingText}
            </span>
          </div>

          <div className="pt-1 flex items-center gap-2 text-xs font-semibold">
            {isEligible ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t.nisabEligibleMsg}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-amber-200/90">
                <Info className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>{t.nisabBelowMsg}</span>
              </span>
            )}
          </div>

          {/* Automatic Official Gold & Silver Rate Strip */}
          <div className="pt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-600 dark:text-stone-300">
            <span className="font-semibold text-emerald-900 dark:text-amber-300">
              {t.officialRateLabel}
            </span>
            <span
              dir="ltr"
              className="font-semibold text-slate-800 dark:text-stone-100 tabular-nums"
            >
              24K Gold {formatCurrency(goldPricePerGram, currencySymbol)}/g · Silver{' '}
              {formatCurrency(silverPricePerGram, currencySymbol)}/g
            </span>
            <button
              type="button"
              onClick={onSyncOfficialPrices}
              disabled={isFetchingMetalPrices}
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-amber-300 hover:underline disabled:opacity-60 cursor-pointer whitespace-nowrap"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${
                  isFetchingMetalPrices ? 'animate-spin' : ''
                }`}
              />
              <span>
                {isFetchingMetalPrices
                  ? t.refreshingPriceLabel
                  : t.refreshOfficialPriceBtn}
              </span>
            </button>
          </div>
        </div>

        {/* Simple Silver vs Gold Nisab Switch */}
        <div className="inline-flex rounded-xl bg-emerald-50 dark:bg-[#1E0C13] p-1 border border-emerald-200 dark:border-[#4E192A] self-start md:self-center shrink-0">
          <button
            type="button"
            onClick={() => onNisabStandardChange('silver')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              nisabStandard === 'silver'
                ? 'bg-emerald-700 dark:bg-[#881337] text-white shadow-2xs'
                : 'text-slate-700 dark:text-stone-300 hover:text-emerald-900 dark:hover:text-white'
            }`}
          >
            {t.nisabSilverBtn}
          </button>
          <button
            type="button"
            onClick={() => onNisabStandardChange('gold')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              nisabStandard === 'gold'
                ? 'bg-amber-500 text-slate-950 shadow-2xs'
                : 'text-slate-700 dark:text-stone-300 hover:text-emerald-900 dark:hover:text-white'
            }`}
          >
            {t.nisabGoldBtn}
          </button>
        </div>
      </div>

      {/* Explanatory Drawer */}
      {showExplanation && (
        <div className="p-4 sm:p-5 rounded-b-2xl bg-emerald-50/50 dark:bg-[#1D0B12] border-t border-emerald-200 dark:border-[#4A1525] text-xs text-slate-700 dark:text-stone-200 space-y-2 leading-relaxed">
          <div className="font-bold text-emerald-950 dark:text-amber-300 flex items-center gap-1.5">
            <Info className="w-4 h-4" />
            <span>{t.nisabScholarTitle}</span>
          </div>
          <p>
            {t.nisabSilverExplain} ({SILVER_NISAB_GRAMS}g / {silverNisabTolas})
          </p>
          <p>
            {t.nisabGoldExplain} ({GOLD_NISAB_GRAMS}g / {goldNisabTolas})
          </p>
          <p className="text-slate-500 dark:text-stone-400 italic">
            {t.nisabRefNote}
          </p>
        </div>
      )}
    </section>
  );
};
