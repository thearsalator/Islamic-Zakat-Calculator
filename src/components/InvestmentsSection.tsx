import React, { useState } from 'react';
import {
  TrendingUp,
  LineChart,
  Coins,
  ShieldCheck,
  HelpCircle,
  PiggyBank,
} from 'lucide-react';
import { ZakatState } from '../types';
import { formatCurrency } from '../utils/zakatCalculator';
import { TranslationBundle } from '../i18n/translations';
import { SubSectionField } from './FormControls';

interface InvestmentsSectionProps {
  confirmedState: ZakatState;
  confirmedTotal: number;
  currencySymbol: string;
  rawInputs: Record<string, string>;
  confirmedFields: Record<string, boolean>;
  fieldErrors: Record<string, string>;
  onRawChange: (field: keyof ZakatState, raw: string) => void;
  onConfirmField: (field: keyof ZakatState, isExempt?: boolean) => void;
  onEditField: (field: keyof ZakatState) => void;
  t: TranslationBundle;
}

export const InvestmentsSection: React.FC<InvestmentsSectionProps> = ({
  confirmedState,
  confirmedTotal,
  currencySymbol,
  rawInputs,
  confirmedFields,
  fieldErrors,
  onRawChange,
  onConfirmField,
  onEditField,
  t,
}) => {
  const [showFiqhGuide, setShowFiqhGuide] = useState(false);

  return (
    <section className="bg-white dark:bg-[#151013] rounded-2xl border border-emerald-200/90 dark:border-[#4A1525] shadow-xs overflow-hidden transition-colors">
      {/* Header */}
      <div className="p-5 sm:p-6 bg-emerald-50/70 dark:bg-[#230912] border-b border-emerald-200/80 dark:border-[#4A1525]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-700 dark:bg-[#881337] text-white shadow-xs shrink-0">
              <LineChart className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {t.investmentsTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-300">
                {t.investmentsSubtitle}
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
              <span>{t.fiqhInvestmentsBtn}</span>
            </button>
            <div className="text-end">
              <div className="text-xs text-slate-500 dark:text-stone-400 font-medium">
                {t.investmentsSubtotal}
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
              <span>{t.fiqhInvestmentsTitle}</span>
            </div>
            <ul className="list-disc ps-5 space-y-1.5">
              {t.fiqhInvestmentsPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Sub-sections */}
      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <SubSectionField
          fieldKey="sharesShortTermTrading"
          icon={<TrendingUp className="w-4 h-4" />}
          copy={t.investmentFields.sharesShortTermTrading}
          rawValue={rawInputs.sharesShortTermTrading ?? ''}
          numericValue={confirmedState.sharesShortTermTrading}
          onChangeRaw={(val) => onRawChange('sharesShortTermTrading', val)}
          isConfirmed={!!confirmedFields.sharesShortTermTrading}
          onConfirm={() => onConfirmField('sharesShortTermTrading')}
          onEdit={() => onEditField('sharesShortTermTrading')}
          errorMsg={fieldErrors.sharesShortTermTrading}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="sharesLongTermPassive"
          icon={<LineChart className="w-4 h-4" />}
          copy={t.investmentFields.sharesLongTermPassive}
          rawValue={rawInputs.sharesLongTermPassive ?? ''}
          numericValue={confirmedState.sharesLongTermPassive}
          onChangeRaw={(val) => onRawChange('sharesLongTermPassive', val)}
          isConfirmed={!!confirmedFields.sharesLongTermPassive}
          onConfirm={() => onConfirmField('sharesLongTermPassive')}
          onEdit={() => onEditField('sharesLongTermPassive')}
          errorMsg={fieldErrors.sharesLongTermPassive}
          currencySymbol={currencySymbol}
          t={t}
          helperNote={
            confirmedFields.sharesLongTermPassive
              ? `${t.zakatable30Note} ${formatCurrency(
                  (confirmedState.sharesLongTermPassive || 0) * 0.3,
                  currencySymbol
                )}`
              : undefined
          }
        />

        <SubSectionField
          fieldKey="cryptoValue"
          icon={<Coins className="w-4 h-4" />}
          copy={t.investmentFields.cryptoValue}
          rawValue={rawInputs.cryptoValue ?? ''}
          numericValue={confirmedState.cryptoValue}
          onChangeRaw={(val) => onRawChange('cryptoValue', val)}
          isConfirmed={!!confirmedFields.cryptoValue}
          onConfirm={() => onConfirmField('cryptoValue')}
          onEdit={() => onEditField('cryptoValue')}
          errorMsg={fieldErrors.cryptoValue}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="accessibleRetirementFunds"
          icon={<PiggyBank className="w-4 h-4" />}
          copy={t.investmentFields.accessibleRetirementFunds}
          rawValue={rawInputs.accessibleRetirementFunds ?? ''}
          numericValue={confirmedState.accessibleRetirementFunds}
          onChangeRaw={(val) => onRawChange('accessibleRetirementFunds', val)}
          isConfirmed={!!confirmedFields.accessibleRetirementFunds}
          onConfirm={() => onConfirmField('accessibleRetirementFunds')}
          onEdit={() => onEditField('accessibleRetirementFunds')}
          errorMsg={fieldErrors.accessibleRetirementFunds}
          currencySymbol={currencySymbol}
          t={t}
        />
      </div>
    </section>
  );
};
