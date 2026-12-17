import React from 'react';
import { Wallet, Landmark, Banknote, HandCoins, PiggyBank } from 'lucide-react';
import { ZakatState } from '../types';
import { formatCurrency } from '../utils/zakatCalculator';
import { TranslationBundle } from '../i18n/translations';
import { SubSectionField } from './FormControls';

interface CashSectionProps {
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

export const CashSection: React.FC<CashSectionProps> = ({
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
  return (
    <section className="bg-white dark:bg-[#151013] rounded-2xl border border-emerald-200/90 dark:border-[#4A1525] shadow-xs overflow-hidden transition-colors">
      {/* Section Header */}
      <div className="p-5 sm:p-6 bg-emerald-50/70 dark:bg-[#230912] border-b border-emerald-200/80 dark:border-[#4A1525]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-700 dark:bg-[#881337] text-white shadow-xs shrink-0">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {t.cashTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-300">
                {t.cashSubtitle}
              </p>
            </div>
          </div>

          <div className="text-end shrink-0">
            <div className="text-xs text-slate-500 dark:text-stone-400 font-medium">
              {t.cashSubtotal}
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

      {/* Sub-sections */}
      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <SubSectionField
          fieldKey="cashInHand"
          icon={<Banknote className="w-4 h-4" />}
          copy={t.cashFields.cashInHand}
          rawValue={rawInputs.cashInHand ?? ''}
          numericValue={confirmedState.cashInHand}
          onChangeRaw={(val) => onRawChange('cashInHand', val)}
          isConfirmed={!!confirmedFields.cashInHand}
          onConfirm={() => onConfirmField('cashInHand')}
          onEdit={() => onEditField('cashInHand')}
          errorMsg={fieldErrors.cashInHand}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="bankSavings"
          icon={<Landmark className="w-4 h-4" />}
          copy={t.cashFields.bankSavings}
          rawValue={rawInputs.bankSavings ?? ''}
          numericValue={confirmedState.bankSavings}
          onChangeRaw={(val) => onRawChange('bankSavings', val)}
          isConfirmed={!!confirmedFields.bankSavings}
          onConfirm={() => onConfirmField('bankSavings')}
          onEdit={() => onEditField('bankSavings')}
          errorMsg={fieldErrors.bankSavings}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="moneyLentExpectedBack"
          icon={<HandCoins className="w-4 h-4" />}
          copy={t.cashFields.moneyLentExpectedBack}
          rawValue={rawInputs.moneyLentExpectedBack ?? ''}
          numericValue={confirmedState.moneyLentExpectedBack}
          onChangeRaw={(val) => onRawChange('moneyLentExpectedBack', val)}
          isConfirmed={!!confirmedFields.moneyLentExpectedBack}
          onConfirm={() => onConfirmField('moneyLentExpectedBack')}
          onEdit={() => onEditField('moneyLentExpectedBack')}
          errorMsg={fieldErrors.moneyLentExpectedBack}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="foreignCurrencyValue"
          icon={<PiggyBank className="w-4 h-4" />}
          copy={t.cashFields.foreignCurrencyValue}
          rawValue={rawInputs.foreignCurrencyValue ?? ''}
          numericValue={confirmedState.foreignCurrencyValue}
          onChangeRaw={(val) => onRawChange('foreignCurrencyValue', val)}
          isConfirmed={!!confirmedFields.foreignCurrencyValue}
          onConfirm={() => onConfirmField('foreignCurrencyValue')}
          onEdit={() => onEditField('foreignCurrencyValue')}
          errorMsg={fieldErrors.foreignCurrencyValue}
          currencySymbol={currencySymbol}
          t={t}
        />
      </div>
    </section>
  );
};
