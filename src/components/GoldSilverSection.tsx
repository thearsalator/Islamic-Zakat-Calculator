import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  HelpCircle,
  ShieldCheck,
  Scale,
  Award,
  CheckCircle2,
  AlertCircle,
  Info,
  ChevronDown,
  Edit3,
} from 'lucide-react';
import { GoldPurity, ZakatState } from '../types';
import {
  calculateGoldValue,
  calculateSilverValue,
  formatCurrency,
} from '../utils/zakatCalculator';
import { TranslationBundle } from '../i18n/translations';

interface GoldSilverSectionProps {
  state: ZakatState;
  confirmedTotal: number;
  currencySymbol: string;
  rawMetalWeights: Record<string, string>;
  confirmedMetalItems: Record<string, boolean>;
  metalItemErrors: Record<string, string>;
  onAddGoldItem: () => void;
  onRemoveGoldItem: (id: string) => void;
  onUpdateGoldItem: (
    id: string,
    field: 'description' | 'weight' | 'purity' | 'isPersonalJewelry',
    value: string | number | boolean
  ) => void;
  onAddSilverItem: () => void;
  onRemoveSilverItem: (id: string) => void;
  onUpdateSilverItem: (
    id: string,
    field: 'description' | 'weight' | 'isPersonalJewelry',
    value: string | number | boolean
  ) => void;
  onMetalWeightRawChange: (
    type: 'gold' | 'silver',
    id: string,
    raw: string
  ) => void;
  onConfirmMetalItem: (id: string) => void;
  onEditMetalItem: (id: string) => void;
  onTogglePersonalJewelry: (include: boolean) => void;
  t: TranslationBundle;
}

export const GoldSilverSection: React.FC<GoldSilverSectionProps> = ({
  state,
  confirmedTotal,
  currencySymbol,
  rawMetalWeights,
  confirmedMetalItems,
  metalItemErrors,
  onAddGoldItem,
  onRemoveGoldItem,
  onUpdateGoldItem,
  onAddSilverItem,
  onRemoveSilverItem,
  onUpdateSilverItem,
  onMetalWeightRawChange,
  onConfirmMetalItem,
  onEditMetalItem,
  onTogglePersonalJewelry,
  t,
}) => {
  const [showFiqhGuide, setShowFiqhGuide] = useState(false);
  const [showGoldDetails, setShowGoldDetails] = useState(false);
  const [showSilverDetails, setShowSilverDetails] = useState(false);

  return (
    <section className="bg-white dark:bg-[#151013] rounded-2xl border border-emerald-200/90 dark:border-[#4A1525] shadow-xs overflow-hidden transition-colors">
      {/* Header */}
      <div className="p-5 sm:p-6 bg-emerald-50/70 dark:bg-[#230912] border-b border-emerald-200/80 dark:border-[#4A1525]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500 text-slate-950 shadow-xs shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {t.metalsTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-300">
                {t.metalsSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowFiqhGuide(!showFiqhGuide)}
              className="text-xs font-semibold flex items-center gap-1.5 bg-white dark:bg-[#1A0910] text-emerald-800 dark:text-amber-200 px-3 py-2 rounded-lg border border-emerald-300 dark:border-[#631C32] hover:bg-emerald-50 dark:hover:bg-[#2C0E19] transition-colors cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{t.fiqhJewelryBtn}</span>
            </button>
            <div className="text-end">
              <div className="text-xs text-slate-500 dark:text-stone-400 font-medium">
                {t.metalsSubtotal}
              </div>
              <div
                dir="ltr"
                className="text-lg font-extrabold text-emerald-900 dark:text-amber-300 tabular-nums"
              >
                {formatCurrency(confirmedTotal, currencySymbol)}
              </div>
            </div>
          </div>
        </div>

        {showFiqhGuide && (
          <div className="mt-4 p-4 rounded-xl bg-white dark:bg-[#120A0E] border border-emerald-200 dark:border-[#591E32] text-xs text-slate-700 dark:text-stone-200 space-y-2 leading-relaxed">
            <div className="font-bold text-emerald-950 dark:text-amber-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.fiqhJewelryTitle}</span>
            </div>
            <p>{t.fiqhHanafiText}</p>
            <p>{t.fiqhJumhoorText}</p>
          </div>
        )}

        {/* School of Thought Toggle */}
        <div className="mt-4 pt-3 border-t border-emerald-200/70 dark:border-[#4A1525] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="text-slate-700 dark:text-stone-200 font-semibold flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-emerald-700 dark:text-amber-300" />
            <span>{t.jewelryRuleLabel}</span>
          </div>
          <div className="inline-flex rounded-lg bg-white dark:bg-[#120A0E] p-1 border border-emerald-200 dark:border-[#4E1B2B]">
            <button
              type="button"
              onClick={() => onTogglePersonalJewelry(true)}
              className={`px-3 py-1.5 text-xs rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                state.includePersonalJewelry
                  ? 'bg-emerald-700 dark:bg-[#881337] text-white'
                  : 'text-slate-700 dark:text-stone-300 hover:text-emerald-900 dark:hover:text-white'
              }`}
            >
              {t.hanafiRuleBtn}
            </button>
            <button
              type="button"
              onClick={() => onTogglePersonalJewelry(false)}
              className={`px-3 py-1.5 text-xs rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                !state.includePersonalJewelry
                  ? 'bg-emerald-700 dark:bg-[#881337] text-white'
                  : 'text-slate-700 dark:text-stone-300 hover:text-emerald-900 dark:hover:text-white'
              }`}
            >
              {t.shafiiRuleBtn}
            </button>
          </div>
        </div>
      </div>

      {/* Gold & Silver Lists */}
      <div className="p-5 sm:p-6 space-y-6">
        {/* GOLD SUBSECTION */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {t.goldSubTitle}
              </h3>
              <span className="text-xs text-slate-500 dark:text-stone-400">
                {t.compulsoryBadge}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowGoldDetails(!showGoldDetails)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-[#26121A] text-emerald-800 dark:text-amber-200 border border-emerald-200 dark:border-[#5C2034] hover:bg-emerald-100 dark:hover:bg-[#341622] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Info className="w-3.5 h-3.5" />
                <span>{showGoldDetails ? t.hideDetails : t.moreDetails}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    showGoldDetails ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={onAddGoldItem}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 dark:text-amber-200 bg-emerald-50 dark:bg-[#26121A] hover:bg-emerald-100 dark:hover:bg-[#341622] px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-[#5C2034] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addGoldBtn}</span>
              </button>
            </div>
          </div>

          {showGoldDetails && (
            <div className="p-3.5 rounded-xl bg-emerald-50/50 dark:bg-[#1D0B12] border border-emerald-200 dark:border-[#591E32] text-xs space-y-1.5 text-slate-700 dark:text-stone-200 leading-relaxed">
              <p>
                <strong className="text-emerald-900 dark:text-amber-300">
                  {t.whatItMeansLabel}{' '}
                </strong>
                {t.goldMoreDetails.whatIsIt}
              </p>
              <p>
                <strong className="text-emerald-900 dark:text-amber-300">
                  {t.islamicRulingLabel}{' '}
                </strong>
                {t.goldMoreDetails.islamicRuling}
              </p>
            </div>
          )}

          <div className="space-y-3">
            {state.goldItems.map((item) => {
              const { pureGrams, value } = calculateGoldValue(
                item.weight,
                state.weightUnit,
                item.purity,
                state.customGoldPricePerGram,
                item.isPersonalJewelry,
                state.includePersonalJewelry
              );
              const isConfirmed = !!confirmedMetalItems[item.id];
              const errorMsg = metalItemErrors[item.id];
              const rawWeight = rawMetalWeights[item.id] ?? '';

              return (
                <div
                  key={item.id}
                  id={`box-metal-${item.id}`}
                  className={`p-4 rounded-xl border transition-colors space-y-3 ${
                    errorMsg
                      ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-400 dark:border-rose-700'
                      : isConfirmed
                      ? 'bg-emerald-50/60 dark:bg-[#230B14] border-emerald-300 dark:border-[#7A1D3B]'
                      : 'bg-slate-50/70 dark:bg-[#191115] border-slate-200 dark:border-[#3D1623]'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                    <div className="sm:col-span-4">
                      <label className="block text-xs text-slate-600 dark:text-stone-300 font-semibold mb-1">
                        {t.itemDescLabel}
                      </label>
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) =>
                          onUpdateGoldItem(item.id, 'description', e.target.value)
                        }
                        placeholder={t.goldPlaceholder}
                        className="w-full px-3 py-2 text-xs bg-white dark:bg-[#10090C] rounded-lg border border-slate-300 dark:border-[#4E1B2B] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-amber-400"
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <label
                        htmlFor={`field-metal-${item.id}`}
                        className="block text-xs text-slate-600 dark:text-stone-300 font-semibold mb-1"
                      >
                        {t.weightLabel} ({state.weightUnit})
                      </label>
                      <input
                        id={`field-metal-${item.id}`}
                        type="number"
                        min="0"
                        step="any"
                        dir="ltr"
                        value={rawWeight}
                        onChange={(e) =>
                          onMetalWeightRawChange('gold', item.id, e.target.value)
                        }
                        placeholder={t.compulsoryPlaceholder}
                        className="w-full px-3 py-2 text-sm bg-white dark:bg-[#10090C] rounded-lg border border-slate-300 dark:border-[#4E1B2B] font-semibold tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-amber-400"
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <label className="block text-xs text-slate-600 dark:text-stone-300 font-semibold mb-1">
                        {t.purityLabel}
                      </label>
                      <select
                        value={item.purity}
                        onChange={(e) =>
                          onUpdateGoldItem(
                            item.id,
                            'purity',
                            e.target.value as GoldPurity
                          )
                        }
                        dir="ltr"
                        className="w-full px-2.5 py-2 text-xs bg-white dark:bg-[#10090C] rounded-lg border border-slate-300 dark:border-[#4E1B2B] font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-amber-400 cursor-pointer"
                      >
                        <option value="24k">{t.purityOptions['24k']}</option>
                        <option value="22k">{t.purityOptions['22k']}</option>
                        <option value="21k">{t.purityOptions['21k']}</option>
                        <option value="18k">{t.purityOptions['18k']}</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2 pb-1">
                      <label className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-stone-200 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={item.isPersonalJewelry}
                          onChange={(e) =>
                            onUpdateGoldItem(
                              item.id,
                              'isPersonalJewelry',
                              e.target.checked
                            )
                          }
                          className="rounded text-emerald-700 focus:ring-emerald-600"
                        />
                        <span>{t.personalWearCheck}</span>
                      </label>

                      {state.goldItems.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onRemoveGoldItem(item.id)}
                          className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 p-1 cursor-pointer"
                          title={t.removeBtn}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Confirm row under gold item */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-[#3D1623]">
                    <div
                      dir="ltr"
                      className="text-xs font-bold text-slate-800 dark:text-stone-200 tabular-nums"
                    >
                      {formatCurrency(value, currencySymbol)}{' '}
                      <span className="font-normal text-slate-500 dark:text-stone-400">
                        ({pureGrams.toFixed(2)}g {t.pureGramsLabel})
                      </span>
                    </div>

                    {isConfirmed ? (
                      <button
                        type="button"
                        onClick={() => onEditMetalItem(item.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-emerald-100 dark:bg-[#3A1020] text-emerald-900 dark:text-amber-200 border border-emerald-300 dark:border-[#7A203E] cursor-pointer whitespace-nowrap"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t.confirmedLabel}</span>
                        <Edit3 className="w-3 h-3 opacity-75" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onConfirmMetalItem(item.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-emerald-700 hover:bg-emerald-800 dark:bg-[#7A1230] dark:hover:bg-[#94173B] text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t.confirmBtn}</span>
                      </button>
                    )}
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errorMsg}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SILVER SUBSECTION */}
        <div className="pt-5 border-t border-slate-200 dark:border-[#3D1623] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {t.silverSubTitle}
              </h3>
              <span className="text-xs text-slate-500 dark:text-stone-400">
                {t.compulsoryBadge}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowSilverDetails(!showSilverDetails)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-[#26121A] text-emerald-800 dark:text-amber-200 border border-emerald-200 dark:border-[#5C2034] hover:bg-emerald-100 dark:hover:bg-[#341622] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Info className="w-3.5 h-3.5" />
                <span>{showSilverDetails ? t.hideDetails : t.moreDetails}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    showSilverDetails ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={onAddSilverItem}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 dark:text-amber-200 bg-emerald-50 dark:bg-[#26121A] hover:bg-emerald-100 dark:hover:bg-[#341622] px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-[#5C2034] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addSilverBtn}</span>
              </button>
            </div>
          </div>

          {showSilverDetails && (
            <div className="p-3.5 rounded-xl bg-emerald-50/50 dark:bg-[#1D0B12] border border-emerald-200 dark:border-[#591E32] text-xs space-y-1.5 text-slate-700 dark:text-stone-200 leading-relaxed">
              <p>
                <strong className="text-emerald-900 dark:text-amber-300">
                  {t.whatItMeansLabel}{' '}
                </strong>
                {t.silverMoreDetails.whatIsIt}
              </p>
              <p>
                <strong className="text-emerald-900 dark:text-amber-300">
                  {t.islamicRulingLabel}{' '}
                </strong>
                {t.silverMoreDetails.islamicRuling}
              </p>
            </div>
          )}

          <div className="space-y-3">
            {state.silverItems.map((item) => {
              const { grams, value } = calculateSilverValue(
                item.weight,
                state.weightUnit,
                state.customSilverPricePerGram,
                item.isPersonalJewelry,
                state.includePersonalJewelry
              );
              const isConfirmed = !!confirmedMetalItems[item.id];
              const errorMsg = metalItemErrors[item.id];
              const rawWeight = rawMetalWeights[item.id] ?? '';

              return (
                <div
                  key={item.id}
                  id={`box-metal-${item.id}`}
                  className={`p-4 rounded-xl border transition-colors space-y-3 ${
                    errorMsg
                      ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-400 dark:border-rose-700'
                      : isConfirmed
                      ? 'bg-emerald-50/60 dark:bg-[#230B14] border-emerald-300 dark:border-[#7A1D3B]'
                      : 'bg-slate-50/70 dark:bg-[#191115] border-slate-200 dark:border-[#3D1623]'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                    <div className="sm:col-span-6">
                      <label className="block text-xs text-slate-600 dark:text-stone-300 font-semibold mb-1">
                        {t.itemDescLabel}
                      </label>
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) =>
                          onUpdateSilverItem(item.id, 'description', e.target.value)
                        }
                        placeholder={t.silverPlaceholder}
                        className="w-full px-3 py-2 text-xs bg-white dark:bg-[#10090C] rounded-lg border border-slate-300 dark:border-[#4E1B2B] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-amber-400"
                      />
                    </div>

                    <div className="sm:col-span-4">
                      <label
                        htmlFor={`field-metal-${item.id}`}
                        className="block text-xs text-slate-600 dark:text-stone-300 font-semibold mb-1"
                      >
                        {t.weightLabel} ({state.weightUnit})
                      </label>
                      <input
                        id={`field-metal-${item.id}`}
                        type="number"
                        min="0"
                        step="any"
                        dir="ltr"
                        value={rawWeight}
                        onChange={(e) =>
                          onMetalWeightRawChange('silver', item.id, e.target.value)
                        }
                        placeholder={t.compulsoryPlaceholder}
                        className="w-full px-3 py-2 text-sm bg-white dark:bg-[#10090C] rounded-lg border border-slate-300 dark:border-[#4E1B2B] font-semibold tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-amber-400"
                      />
                    </div>

                    <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2 pb-1">
                      <label className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-stone-200 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={item.isPersonalJewelry}
                          onChange={(e) =>
                            onUpdateSilverItem(
                              item.id,
                              'isPersonalJewelry',
                              e.target.checked
                            )
                          }
                          className="rounded text-emerald-700 focus:ring-emerald-600"
                        />
                        <span>{t.personalWearCheck}</span>
                      </label>

                      {state.silverItems.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onRemoveSilverItem(item.id)}
                          className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 p-1 cursor-pointer"
                          title={t.removeBtn}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Confirm row under silver item */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-[#3D1623]">
                    <div
                      dir="ltr"
                      className="text-xs font-bold text-slate-800 dark:text-stone-200 tabular-nums"
                    >
                      {formatCurrency(value, currencySymbol)}{' '}
                      <span className="font-normal text-slate-500 dark:text-stone-400">
                        ({grams.toFixed(1)}g {t.totalGramsLabel})
                      </span>
                    </div>

                    {isConfirmed ? (
                      <button
                        type="button"
                        onClick={() => onEditMetalItem(item.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-emerald-100 dark:bg-[#3A1020] text-emerald-900 dark:text-amber-200 border border-emerald-300 dark:border-[#7A203E] cursor-pointer whitespace-nowrap"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t.confirmedLabel}</span>
                        <Edit3 className="w-3 h-3 opacity-75" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onConfirmMetalItem(item.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-emerald-700 hover:bg-emerald-800 dark:bg-[#7A1230] dark:hover:bg-[#94173B] text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t.confirmBtn}</span>
                      </button>
                    )}
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errorMsg}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
