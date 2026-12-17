import React, { useState } from 'react';
import {
  Briefcase,
  Package,
  Boxes,
  FileText,
  Truck,
  HelpCircle,
  ShieldCheck,
  Ship,
  CreditCard,
} from 'lucide-react';
import { ZakatState } from '../types';
import { formatCurrency } from '../utils/zakatCalculator';
import { TranslationBundle } from '../i18n/translations';
import { SubSectionField } from './FormControls';

interface BusinessSectionProps {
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

export const BusinessSection: React.FC<BusinessSectionProps> = ({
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
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {t.businessTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-stone-300">
                {t.businessSubtitle}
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
              <span>{t.fiqhBusinessBtn}</span>
            </button>
            <div className="text-end">
              <div className="text-xs text-slate-500 dark:text-stone-400 font-medium">
                {t.businessSubtotal}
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
              <span>{t.fiqhBusinessTitle}</span>
            </div>
            <ul className="list-disc ps-5 space-y-1.5">
              {t.fiqhBusinessPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Sub-sections */}
      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <SubSectionField
          fieldKey="businessInventoryWholesale"
          icon={<Package className="w-4 h-4" />}
          copy={t.businessFields.businessInventoryWholesale}
          rawValue={rawInputs.businessInventoryWholesale ?? ''}
          numericValue={confirmedState.businessInventoryWholesale}
          onChangeRaw={(val) => onRawChange('businessInventoryWholesale', val)}
          isConfirmed={!!confirmedFields.businessInventoryWholesale}
          onConfirm={() => onConfirmField('businessInventoryWholesale')}
          onEdit={() => onEditField('businessInventoryWholesale')}
          errorMsg={fieldErrors.businessInventoryWholesale}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="businessRawMaterials"
          icon={<Boxes className="w-4 h-4" />}
          copy={t.businessFields.businessRawMaterials}
          rawValue={rawInputs.businessRawMaterials ?? ''}
          numericValue={confirmedState.businessRawMaterials}
          onChangeRaw={(val) => onRawChange('businessRawMaterials', val)}
          isConfirmed={!!confirmedFields.businessRawMaterials}
          onConfirm={() => onConfirmField('businessRawMaterials')}
          onEdit={() => onEditField('businessRawMaterials')}
          errorMsg={fieldErrors.businessRawMaterials}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="businessGoodsInTransit"
          icon={<Ship className="w-4 h-4" />}
          copy={t.businessFields.businessGoodsInTransit}
          rawValue={rawInputs.businessGoodsInTransit ?? ''}
          numericValue={confirmedState.businessGoodsInTransit}
          onChangeRaw={(val) => onRawChange('businessGoodsInTransit', val)}
          isConfirmed={!!confirmedFields.businessGoodsInTransit}
          onConfirm={() => onConfirmField('businessGoodsInTransit')}
          onEdit={() => onEditField('businessGoodsInTransit')}
          errorMsg={fieldErrors.businessGoodsInTransit}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="businessReceivablesDue"
          icon={<FileText className="w-4 h-4" />}
          copy={t.businessFields.businessReceivablesDue}
          rawValue={rawInputs.businessReceivablesDue ?? ''}
          numericValue={confirmedState.businessReceivablesDue}
          onChangeRaw={(val) => onRawChange('businessReceivablesDue', val)}
          isConfirmed={!!confirmedFields.businessReceivablesDue}
          onConfirm={() => onConfirmField('businessReceivablesDue')}
          onEdit={() => onEditField('businessReceivablesDue')}
          errorMsg={fieldErrors.businessReceivablesDue}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="businessCash"
          icon={<Briefcase className="w-4 h-4" />}
          copy={t.businessFields.businessCash}
          rawValue={rawInputs.businessCash ?? ''}
          numericValue={confirmedState.businessCash}
          onChangeRaw={(val) => onRawChange('businessCash', val)}
          isConfirmed={!!confirmedFields.businessCash}
          onConfirm={() => onConfirmField('businessCash')}
          onEdit={() => onEditField('businessCash')}
          errorMsg={fieldErrors.businessCash}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="businessPendingPayouts"
          icon={<CreditCard className="w-4 h-4" />}
          copy={t.businessFields.businessPendingPayouts}
          rawValue={rawInputs.businessPendingPayouts ?? ''}
          numericValue={confirmedState.businessPendingPayouts}
          onChangeRaw={(val) => onRawChange('businessPendingPayouts', val)}
          isConfirmed={!!confirmedFields.businessPendingPayouts}
          onConfirm={() => onConfirmField('businessPendingPayouts')}
          onEdit={() => onEditField('businessPendingPayouts')}
          errorMsg={fieldErrors.businessPendingPayouts}
          currencySymbol={currencySymbol}
          t={t}
        />

        <SubSectionField
          fieldKey="businessFixedAssetsValue"
          icon={<Truck className="w-4 h-4" />}
          copy={t.businessFields.businessFixedAssetsValue}
          isExempt={true}
          isFullWidth={true}
          rawValue={rawInputs.businessFixedAssetsValue ?? ''}
          numericValue={confirmedState.businessFixedAssetsValue}
          onChangeRaw={(val) => onRawChange('businessFixedAssetsValue', val)}
          isConfirmed={!!confirmedFields.businessFixedAssetsValue}
          onConfirm={() => onConfirmField('businessFixedAssetsValue', true)}
          onEdit={() => onEditField('businessFixedAssetsValue')}
          errorMsg={fieldErrors.businessFixedAssetsValue}
          currencySymbol={currencySymbol}
          t={t}
          helperNote={t.zakatableZeroNote}
        />
      </div>
    </section>
  );
};
