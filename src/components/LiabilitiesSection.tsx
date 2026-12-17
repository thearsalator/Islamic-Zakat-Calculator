import React, { useState } from 'react';
import {
  CreditCard,
  Receipt,
  FileMinus,
  HelpCircle,
  ShieldCheck,
} from 'lucide-react';
import { ZakatState } from '../types';
import { formatCurrency } from '../utils/zakatCalculator';
import { TranslationBundle } from '../i18n/translations';
import { SubSectionField } from './FormControls';

interface LiabilitiesSectionProps {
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

export const LiabilitiesSection: React.FC<LiabilitiesSectionProps> = ({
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
              <FileMinus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {t.liabilitiesTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-300">
                {t.liabilitiesSubtitle}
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
              <span>{t.fiqhLiabilitiesBtn}</span>
            </button>
            <div className="text-end">
              <div className="text-xs text-slate-500 dark:text-stone-400 font-medium">
                {t.liabilitiesSubtotal}
              </div>
              <div
                dir="ltr"
                className="text-lg font-extrabold text-rose-700 dark:text-rose-300 tabular-nums"
              >
                -{formatCurrency(confirmedTotal, currencySymbol)}
              </div>
            </div>
          </div>
        </div>

        {showFiqhGuide && (
          <div className="mt-4 p-4 rounded-xl bg-white dark:bg-[#120A0E] border border-emerald-200 dark:border-[#591E32] text-xs text-slate-700 dark:text-stone-200 space-y-2 leading-relaxed">
            <div className="font-bold text-emerald-950 dark:text-amber-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.fiqhLiabilitiesTitle}</span>
            </div>
            <ul className="list-disc ps-5 space-y-1.5">
              {t.fiqhLiabilitiesPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Sub-sections */}
      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <SubSectionField
          fieldKey="billsAndUtilitiesDue"
          icon={<Receipt className="w-4 h-4" />}
          copy={t.liabilityFields.billsAndUtilitiesDue}
          rawValue={rawInputs.billsAndUtilitiesDue ?? ''}
          numericValue={confirmedState.billsAndUtilitiesDue}
          onChangeRaw={(val) => onRawChange('billsAndUtilitiesDue', val)}
          isConfirmed={!!confirmedFields.billsAndUtilitiesDue}
          onConfirm={() => onConfirmField('billsAndUtilitiesDue')}
          onEdit={() => onEditField('billsAndUtilitiesDue')}
          errorMsg={fieldErrors.billsAndUtilitiesDue}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="creditCardsDueNow"
          icon={<CreditCard className="w-4 h-4" />}
          copy={t.liabilityFields.creditCardsDueNow}
          rawValue={rawInputs.creditCardsDueNow ?? ''}
          numericValue={confirmedState.creditCardsDueNow}
          onChangeRaw={(val) => onRawChange('creditCardsDueNow', val)}
          isConfirmed={!!confirmedFields.creditCardsDueNow}
          onConfirm={() => onConfirmField('creditCardsDueNow')}
          onEdit={() => onEditField('creditCardsDueNow')}
          errorMsg={fieldErrors.creditCardsDueNow}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="shortTermDebtInstallmentsDue"
          icon={<FileMinus className="w-4 h-4" />}
          copy={t.liabilityFields.shortTermDebtInstallmentsDue}
          rawValue={rawInputs.shortTermDebtInstallmentsDue ?? ''}
          numericValue={confirmedState.shortTermDebtInstallmentsDue}
          onChangeRaw={(val) => onRawChange('shortTermDebtInstallmentsDue', val)}
          isConfirmed={!!confirmedFields.shortTermDebtInstallmentsDue}
          onConfirm={() => onConfirmField('shortTermDebtInstallmentsDue')}
          onEdit={() => onEditField('shortTermDebtInstallmentsDue')}
          errorMsg={fieldErrors.shortTermDebtInstallmentsDue}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="businessPayablesDue"
          icon={<Receipt className="w-4 h-4" />}
          copy={t.liabilityFields.businessPayablesDue}
          rawValue={rawInputs.businessPayablesDue ?? ''}
          numericValue={confirmedState.businessPayablesDue}
          onChangeRaw={(val) => onRawChange('businessPayablesDue', val)}
          isConfirmed={!!confirmedFields.businessPayablesDue}
          onConfirm={() => onConfirmField('businessPayablesDue')}
          onEdit={() => onEditField('businessPayablesDue')}
          errorMsg={fieldErrors.businessPayablesDue}
          currencySymbol={currencySymbol}
          t={t}
        />
      </div>
    </section>
  );
};
