import React, { useState } from 'react';
import {
  Home,
  Building2,
  TrendingUp,
  ShieldCheck,
  HelpCircle,
  Landmark,
  MapPin,
} from 'lucide-react';
import { ZakatState } from '../types';
import { formatCurrency } from '../utils/zakatCalculator';
import { TranslationBundle } from '../i18n/translations';
import { SubSectionField } from './FormControls';

interface PropertySectionProps {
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

export const PropertySection: React.FC<PropertySectionProps> = ({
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
  const [showFiqhEvidence, setShowFiqhEvidence] = useState(false);

  const estimatedRentalZakat =
    (confirmedFields.rentalIncomeReceived
      ? confirmedState.rentalIncomeReceived
      : 0) * (confirmedState.calendarType === 'solar' ? 0.02577 : 0.025);

  return (
    <section className="bg-white dark:bg-[#151013] rounded-2xl border border-emerald-200/90 dark:border-[#4A1525] shadow-xs overflow-hidden transition-colors">
      {/* Section Header */}
      <div className="p-5 sm:p-6 bg-emerald-50/70 dark:bg-[#230912] border-b border-emerald-200/80 dark:border-[#4A1525]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-700 dark:bg-[#881337] text-white shadow-xs shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {t.propertyTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-300">
                {t.propertySubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowFiqhEvidence(!showFiqhEvidence)}
              className="text-xs font-semibold flex items-center gap-1.5 bg-white dark:bg-[#1A0910] text-emerald-800 dark:text-amber-200 px-3 py-2 rounded-lg border border-emerald-300 dark:border-[#631C32] hover:bg-emerald-50 dark:hover:bg-[#2C0E19] transition-colors cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{t.fiqhPropertyBtn}</span>
            </button>
            <div className="text-end">
              <div className="text-xs text-slate-500 dark:text-stone-400 font-medium">
                {t.propertySubtotal}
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

        {showFiqhEvidence && (
          <div className="mt-4 p-4 rounded-xl bg-white dark:bg-[#120A0E] border border-emerald-200 dark:border-[#591E32] text-xs text-slate-700 dark:text-stone-200 space-y-2 leading-relaxed">
            <div className="font-bold text-emerald-950 dark:text-amber-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.fiqhPropertyTitle}</span>
            </div>
            <ul className="list-disc ps-5 space-y-1.5">
              {t.fiqhPropertyPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Sub-sections */}
      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <SubSectionField
          fieldKey="primaryResidenceValue"
          icon={<Home className="w-4 h-4" />}
          copy={t.propertyFields.primaryResidenceValue}
          isExempt={true}
          isFullWidth={true}
          rawValue={rawInputs.primaryResidenceValue ?? ''}
          numericValue={confirmedState.primaryResidenceValue}
          onChangeRaw={(val) => onRawChange('primaryResidenceValue', val)}
          isConfirmed={!!confirmedFields.primaryResidenceValue}
          onConfirm={() => onConfirmField('primaryResidenceValue', true)}
          onEdit={() => onEditField('primaryResidenceValue')}
          errorMsg={fieldErrors.primaryResidenceValue}
          currencySymbol={currencySymbol}
          t={t}
          helperNote={t.zakatableZeroNote}
        />

        <SubSectionField
          fieldKey="rentalIncomeReceived"
          icon={<Landmark className="w-4 h-4" />}
          copy={t.propertyFields.rentalIncomeReceived}
          isExempt={false}
          isFullWidth={true}
          rawValue={rawInputs.rentalIncomeReceived ?? ''}
          numericValue={confirmedState.rentalIncomeReceived}
          onChangeRaw={(val) => onRawChange('rentalIncomeReceived', val)}
          isConfirmed={!!confirmedFields.rentalIncomeReceived}
          onConfirm={() => onConfirmField('rentalIncomeReceived')}
          onEdit={() => onEditField('rentalIncomeReceived')}
          errorMsg={fieldErrors.rentalIncomeReceived}
          currencySymbol={currencySymbol}
          t={t}
          helperNote={
            confirmedFields.rentalIncomeReceived
              ? `${t.zakatDueOnThis} ${formatCurrency(
                  estimatedRentalZakat,
                  currencySymbol
                )}`
              : undefined
          }
        />

        <SubSectionField
          fieldKey="propertyForResaleMarketValue"
          icon={<TrendingUp className="w-4 h-4" />}
          copy={t.propertyFields.propertyForResaleMarketValue}
          isExempt={false}
          rawValue={rawInputs.propertyForResaleMarketValue ?? ''}
          numericValue={confirmedState.propertyForResaleMarketValue}
          onChangeRaw={(val) => onRawChange('propertyForResaleMarketValue', val)}
          isConfirmed={!!confirmedFields.propertyForResaleMarketValue}
          onConfirm={() => onConfirmField('propertyForResaleMarketValue')}
          onEdit={() => onEditField('propertyForResaleMarketValue')}
          errorMsg={fieldErrors.propertyForResaleMarketValue}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="vacantLandForSaleValue"
          icon={<MapPin className="w-4 h-4" />}
          copy={t.propertyFields.vacantLandForSaleValue}
          isExempt={false}
          rawValue={rawInputs.vacantLandForSaleValue ?? ''}
          numericValue={confirmedState.vacantLandForSaleValue}
          onChangeRaw={(val) => onRawChange('vacantLandForSaleValue', val)}
          isConfirmed={!!confirmedFields.vacantLandForSaleValue}
          onConfirm={() => onConfirmField('vacantLandForSaleValue')}
          onEdit={() => onEditField('vacantLandForSaleValue')}
          errorMsg={fieldErrors.vacantLandForSaleValue}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="vacantLandPersonalUseValue"
          icon={<Home className="w-4 h-4" />}
          copy={t.propertyFields.vacantLandPersonalUseValue}
          isExempt={true}
          isFullWidth={true}
          rawValue={rawInputs.vacantLandPersonalUseValue ?? ''}
          numericValue={confirmedState.vacantLandPersonalUseValue}
          onChangeRaw={(val) => onRawChange('vacantLandPersonalUseValue', val)}
          isConfirmed={!!confirmedFields.vacantLandPersonalUseValue}
          onConfirm={() => onConfirmField('vacantLandPersonalUseValue', true)}
          onEdit={() => onEditField('vacantLandPersonalUseValue')}
          errorMsg={fieldErrors.vacantLandPersonalUseValue}
          currencySymbol={currencySymbol}
          t={t}
          helperNote={t.zakatableZeroNote}
        />
      </div>
    </section>
  );
};
