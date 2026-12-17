import React, { useRef, useState } from 'react';
import {
  X,
  Printer,
  Download,
  Image as ImageIcon,
  ShieldCheck,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { ZakatState, CategoryBreakdown, Language, ThemeMode } from '../types';
import {
  formatCurrency,
  calculateGoldValue,
  calculateSilverValue,
} from '../utils/zakatCalculator';
import { TranslationBundle } from '../i18n/translations';

interface PrintableReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: ZakatState;
  breakdown: CategoryBreakdown;
  currencySymbol: string;
  language: Language;
  theme: ThemeMode;
  t: TranslationBundle;
}

interface ChalanItemRow {
  label: string;
  amount: number;
  note?: string;
  isExempt?: boolean;
  isDeduction?: boolean;
}

interface ChalanGroup {
  title: string;
  subtotal: number;
  isDeductionGroup?: boolean;
  rows: ChalanItemRow[];
}

export const PrintableReceiptModal: React.FC<PrintableReceiptModalProps> = ({
  isOpen,
  onClose,
  state,
  breakdown,
  currencySymbol,
  theme,
  t,
}) => {
  const chalanSheetRef = useRef<HTMLDivElement>(null);
  const [exportingType, setExportingType] = useState<'pdf' | 'image' | 'print' | null>(null);

  if (!isOpen) return null;

  const now = new Date();
  const today = now.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const chalanRef = `ZKT-${now.getFullYear()}${String(
    now.getMonth() + 1
  ).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(
    now.getHours()
  ).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;

  const isEligible = breakdown.isEligibleForZakat > 0;
  const ratePercent = (breakdown.zakatRate * 100).toFixed(
    state.calendarType === 'solar' ? 3 : 2
  );

  // Build detailed itemized groups
  const groups: ChalanGroup[] = [
    {
      title: t.cashTitle,
      subtotal: breakdown.cashTotal,
      rows: [
        { label: t.cashFields.cashInHand.title, amount: state.cashInHand },
        { label: t.cashFields.bankSavings.title, amount: state.bankSavings },
        {
          label: t.cashFields.moneyLentExpectedBack.title,
          amount: state.moneyLentExpectedBack,
        },
        {
          label: t.cashFields.foreignCurrencyValue.title,
          amount: state.foreignCurrencyValue,
        },
      ],
    },
    {
      title: t.metalsTitle,
      subtotal: breakdown.goldTotal + breakdown.silverTotal,
      rows: [
        ...state.goldItems.map((item, idx) => {
          const { pureGrams, value } = calculateGoldValue(
            item.weight,
            state.weightUnit,
            item.purity,
            state.customGoldPricePerGram,
            item.isPersonalJewelry,
            state.includePersonalJewelry
          );
          const itemLabel =
            item.description.trim() || `${t.breakdownGold} #${idx + 1}`;
          const exemptBySchool =
            !state.includePersonalJewelry && item.isPersonalJewelry;
          return {
            label: `${itemLabel} (${item.weight} ${state.weightUnit}, ${item.purity.toUpperCase()})`,
            amount: value,
            note: exemptBySchool
              ? t.exemptStatusLabel
              : `${pureGrams.toFixed(2)}g ${t.pureGramsLabel}`,
            isExempt: exemptBySchool,
          };
        }),
        ...state.silverItems.map((item, idx) => {
          const { grams, value } = calculateSilverValue(
            item.weight,
            state.weightUnit,
            state.customSilverPricePerGram,
            item.isPersonalJewelry,
            state.includePersonalJewelry
          );
          const itemLabel =
            item.description.trim() || `${t.breakdownSilver} #${idx + 1}`;
          const exemptBySchool =
            !state.includePersonalJewelry && item.isPersonalJewelry;
          return {
            label: `${itemLabel} (${item.weight} ${state.weightUnit})`,
            amount: value,
            note: exemptBySchool
              ? t.exemptStatusLabel
              : `${grams.toFixed(1)}g ${t.totalGramsLabel}`,
            isExempt: exemptBySchool,
          };
        }),
      ],
    },
    {
      title: t.propertyTitle,
      subtotal: breakdown.realEstateTotal,
      rows: [
        {
          label: t.propertyFields.primaryResidenceValue.title,
          amount: state.primaryResidenceValue,
          note: t.exemptStatusLabel,
          isExempt: true,
        },
        {
          label: t.propertyFields.rentalIncomeReceived.title,
          amount: state.rentalIncomeReceived,
        },
        {
          label: t.propertyFields.propertyForResaleMarketValue.title,
          amount: state.propertyForResaleMarketValue,
        },
        {
          label: t.propertyFields.vacantLandForSaleValue.title,
          amount: state.vacantLandForSaleValue,
        },
        {
          label: t.propertyFields.vacantLandPersonalUseValue.title,
          amount: state.vacantLandPersonalUseValue,
          note: t.exemptStatusLabel,
          isExempt: true,
        },
      ],
    },
    {
      title: t.businessTitle,
      subtotal: breakdown.businessTotal,
      rows: [
        {
          label: t.businessFields.businessInventoryWholesale.title,
          amount: state.businessInventoryWholesale,
        },
        {
          label: t.businessFields.businessRawMaterials.title,
          amount: state.businessRawMaterials,
        },
        {
          label: t.businessFields.businessGoodsInTransit.title,
          amount: state.businessGoodsInTransit,
        },
        {
          label: t.businessFields.businessReceivablesDue.title,
          amount: state.businessReceivablesDue,
        },
        {
          label: t.businessFields.businessCash.title,
          amount: state.businessCash,
        },
        {
          label: t.businessFields.businessPendingPayouts.title,
          amount: state.businessPendingPayouts,
        },
        {
          label: t.businessFields.businessFixedAssetsValue.title,
          amount: state.businessFixedAssetsValue,
          note: t.exemptStatusLabel,
          isExempt: true,
        },
      ],
    },
    {
      title: t.investmentsTitle,
      subtotal: breakdown.investmentsTotal,
      rows: [
        {
          label: t.investmentFields.sharesShortTermTrading.title,
          amount: state.sharesShortTermTrading,
        },
        {
          label: t.investmentFields.sharesLongTermPassive.title,
          amount: (state.sharesLongTermPassive || 0) * 0.3,
          note:
            state.sharesLongTermPassive > 0
              ? `30% × ${formatCurrency(
                  state.sharesLongTermPassive,
                  currencySymbol
                )}`
              : undefined,
        },
        {
          label: t.investmentFields.cryptoValue.title,
          amount: state.cryptoValue,
        },
        {
          label: t.investmentFields.accessibleRetirementFunds.title,
          amount: state.accessibleRetirementFunds,
        },
      ],
    },
    {
      title: t.liabilitiesTitle,
      subtotal: breakdown.totalLiabilities,
      isDeductionGroup: true,
      rows: [
        {
          label: t.liabilityFields.billsAndUtilitiesDue.title,
          amount: state.billsAndUtilitiesDue,
          isDeduction: true,
        },
        {
          label: t.liabilityFields.creditCardsDueNow.title,
          amount: state.creditCardsDueNow,
          isDeduction: true,
        },
        {
          label: t.liabilityFields.shortTermDebtInstallmentsDue.title,
          amount: state.shortTermDebtInstallmentsDue,
          isDeduction: true,
        },
        {
          label: t.liabilityFields.businessPayablesDue.title,
          amount: state.businessPayablesDue,
          isDeduction: true,
        },
      ],
    },
  ];

  const triggerBlobOrDataDownload = (href: string, filename: string) => {
    const link = document.createElement('a');
    link.href = href;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const captureChalanPng = async (): Promise<string> => {
    const node = chalanSheetRef.current;
    if (!node) {
      throw new Error('Chalan preview is not ready');
    }
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
    const bgColor = theme === 'dark' ? '#151013' : '#ffffff';
    const captureOptions = {
      pixelRatio: 2,
      cacheBust: true,
      backgroundColor: bgColor,
      width: node.scrollWidth,
      height: node.scrollHeight,
    };

    try {
      return await toPng(node, captureOptions);
    } catch {
      return await toPng(node, {
        ...captureOptions,
        skipFonts: true,
      });
    }
  };

  const generateVisualPdf = async (autoPrint = false) => {
    const dataUrl = await captureChalanPng();
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Failed to render Chalan image'));
      img.src = dataUrl;
    });

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 8;
    const contentWidth = pageWidth - margin * 2;
    const usablePageHeight = pageHeight - margin * 2;
    const pxPerMm = img.width / contentWidth;
    const pageContentHeightPx = Math.floor(usablePageHeight * pxPerMm);
    const bgColor = theme === 'dark' ? '#151013' : '#ffffff';

    const fillPageBackground = () => {
      if (theme === 'dark') {
        pdf.setFillColor(21, 16, 19);
      } else {
        pdf.setFillColor(255, 255, 255);
      }
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');
    };

    let srcY = 0;
    let pageIndex = 0;

    while (srcY < img.height) {
      const sliceHeightPx = Math.min(pageContentHeightPx, img.height - srcY);
      const sliceCanvas = document.createElement('canvas');
      sliceCanvas.width = img.width;
      sliceCanvas.height = sliceHeightPx;
      const ctx = sliceCanvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
        ctx.drawImage(
          img,
          0,
          srcY,
          img.width,
          sliceHeightPx,
          0,
          0,
          img.width,
          sliceHeightPx
        );
      }

      const sliceDataUrl = sliceCanvas.toDataURL('image/png');
      const sliceHeightMm = sliceHeightPx / pxPerMm;

      if (pageIndex > 0) {
        pdf.addPage();
      }
      fillPageBackground();
      pdf.addImage(
        sliceDataUrl,
        'PNG',
        margin,
        margin,
        contentWidth,
        sliceHeightMm,
        undefined,
        'FAST'
      );

      srcY += sliceHeightPx;
      pageIndex += 1;
    }

    if (autoPrint) {
      pdf.autoPrint();
    }
    pdf.save(`Zakat-Chalan-${chalanRef}.pdf`);
  };

  const handleDownloadPdf = async () => {
    if (exportingType) return;
    setExportingType('pdf');
    try {
      await generateVisualPdf(false);
    } finally {
      setExportingType(null);
    }
  };

  const handleDownloadImage = async () => {
    if (exportingType) return;
    setExportingType('image');
    try {
      const dataUrl = await captureChalanPng();
      triggerBlobOrDataDownload(dataUrl, `Zakat-Chalan-${chalanRef}.png`);
    } finally {
      setExportingType(null);
    }
  };

  const handlePrint = async () => {
    if (exportingType) return;
    let inIframe = false;
    try {
      inIframe = window.self !== window.top;
    } catch {
      inIframe = true;
    }

    if (!inIframe) {
      window.print();
      return;
    }

    // Embedded preview iframes block window.print(); generate a print-ready PDF file directly
    setExportingType('print');
    try {
      await generateVisualPdf(true);
    } finally {
      setExportingType(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 print:p-0 print:static print:bg-white">
      <div className="bg-white dark:bg-[#151013] w-full max-w-3xl rounded-2xl shadow-2xl border border-emerald-200 dark:border-[#5C172D] overflow-hidden flex flex-col max-h-[92vh] print:max-h-none print:border-none print:shadow-none print:max-w-full print:bg-white">
        {/* Top Modal Action Bar (Hidden in Print) */}
        <div className="px-5 py-3.5 bg-emerald-950 dark:bg-[#26050F] text-white flex flex-wrap items-center justify-between gap-3 print:hidden shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-300" />
            <span className="text-sm font-bold text-white">
              {t.receiptHeaderTitle}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={exportingType !== null}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              {exportingType === 'pdf' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>
                {exportingType === 'pdf' ? t.exportingLabel : t.downloadChalanBtn}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadImage}
              disabled={exportingType !== null}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 disabled:opacity-60 dark:bg-[#5C172D] dark:hover:bg-[#7A1D3B] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              {exportingType === 'image' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ImageIcon className="w-4 h-4" />
              )}
              <span>
                {exportingType === 'image' ? t.exportingLabel : t.downloadImageBtn}
              </span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              disabled={exportingType !== null}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 disabled:opacity-60 dark:bg-[#881337] dark:hover:bg-[#9F1239] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              {exportingType === 'print' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Printer className="w-4 h-4" />
              )}
              <span>
                {exportingType === 'print' ? t.exportingLabel : t.printSavePdfBtn}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeBtn}
              title={t.closeBtn}
              className="p-2 rounded-lg bg-emerald-900/70 hover:bg-emerald-800 dark:bg-black/40 dark:hover:bg-black/70 text-white border border-emerald-700/60 dark:border-[#6E1A33] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Themed Chalan Document */}
        <div className="overflow-y-auto print:overflow-visible">
          <div
            ref={chalanSheetRef}
            className="w-full bg-white dark:bg-[#151013] text-slate-900 dark:text-stone-100"
          >
          {/* Themed Chalan Banner Header */}
          <div className="p-6 sm:p-7 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 dark:from-[#2B0612] dark:via-[#4A081D] dark:to-[#19050B] text-white text-center space-y-2 print:bg-emerald-900">
            <div className="font-arabic text-2xl sm:text-3xl text-amber-300">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {t.receiptTitle}
            </h1>
            <p className="text-xs text-emerald-100/90 dark:text-rose-100/80">
              {t.receiptSubtitle}
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-emerald-200 dark:text-amber-200/90 tabular-nums">
              <span>
                {t.chalanRefLabel}: <strong dir="ltr">{chalanRef}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t.assessmentDateLabel}: <strong>{today}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t.nisabBasisLabel}:{' '}
                <strong>
                  {state.nisabStandard === 'silver' ? 'Silver (595g)' : 'Gold (85g)'}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t.calendarBasisLabel}:{' '}
                <strong dir="ltr">{ratePercent}%</strong>
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-7 space-y-6 text-slate-900 dark:text-stone-100 print:text-slate-900">
            {/* Highly Highlighted Payable Zakat Hero Box */}
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-emerald-50 via-amber-50/60 to-emerald-50 dark:from-[#2B0713] dark:via-[#3D0B1B] dark:to-[#22060F] border-2 border-emerald-600 dark:border-amber-400 shadow-sm text-center space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-amber-300">
                {t.fardhPayableLabel}
              </div>
              <div
                dir="ltr"
                className="text-4xl sm:text-5xl font-black tracking-tight text-emerald-950 dark:text-amber-300 print:text-emerald-950 tabular-nums"
              >
                {formatCurrency(breakdown.zakatDue, currencySymbol)}
              </div>
              <div className="text-xs font-semibold text-slate-700 dark:text-stone-200 flex flex-wrap items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-amber-300 shrink-0" />
                <span>
                  {isEligible ? t.summaryEligibleText : t.summaryBelowText}
                </span>
              </div>
              <div className="text-xs text-slate-600 dark:text-stone-300 pt-1 tabular-nums">
                {t.calculationFormulaLabel}:{' '}
                <span dir="ltr" className="font-bold">
                  {formatCurrency(breakdown.netZakatableWealth, currencySymbol)} ×{' '}
                  {ratePercent}% ={' '}
                  {formatCurrency(breakdown.zakatDue, currencySymbol)}
                </span>
              </div>
            </div>

            {/* 3-Box Summary Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-[#1E0C13] border border-emerald-200 dark:border-[#4A1525]">
                <div className="text-slate-600 dark:text-stone-300 font-medium">
                  {t.grossAssetsLabel}
                </div>
                <div
                  dir="ltr"
                  className="text-base font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums"
                >
                  {formatCurrency(breakdown.grossAssets, currencySymbol)}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-rose-50/60 dark:bg-[#230B14] border border-rose-200 dark:border-[#5C172D]">
                <div className="text-slate-600 dark:text-stone-300 font-medium">
                  {t.lessLiabilitiesLabel}
                </div>
                <div
                  dir="ltr"
                  className="text-base font-extrabold text-rose-700 dark:text-rose-300 mt-1 tabular-nums"
                >
                  -{formatCurrency(breakdown.totalLiabilities, currencySymbol)}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-100/70 dark:bg-[#2B0915] border border-emerald-300 dark:border-[#7A1D3B]">
                <div className="text-emerald-900 dark:text-amber-200 font-semibold">
                  {t.netWealthLabel}
                </div>
                <div
                  dir="ltr"
                  className="text-base font-extrabold text-emerald-950 dark:text-amber-300 mt-1 tabular-nums"
                >
                  {formatCurrency(breakdown.netZakatableWealth, currencySymbol)}
                </div>
              </div>
            </div>

            {/* Detailed Itemized Breakdown by Section */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white border-b border-emerald-200 dark:border-[#4A1525] pb-2">
                {t.assetLiabilityTableTitle}
              </h2>

              {groups.map((group, gIdx) => (
                <div
                  key={gIdx}
                  className="rounded-xl border border-emerald-200/80 dark:border-[#4A1525] overflow-hidden"
                >
                  <div className="px-4 py-2.5 bg-emerald-50/80 dark:bg-[#220912] border-b border-emerald-200/80 dark:border-[#4A1525] flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-emerald-950 dark:text-white">
                      {group.title}
                    </span>
                    <span
                      dir="ltr"
                      className={`tabular-nums ${
                        group.isDeductionGroup
                          ? 'text-rose-700 dark:text-rose-300'
                          : 'text-emerald-800 dark:text-amber-300'
                      }`}
                    >
                      {group.isDeductionGroup ? '-' : ''}
                      {formatCurrency(group.subtotal, currencySymbol)}
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-[#33131E] text-xs">
                    {group.rows.map((row, rIdx) => (
                      <div
                        key={rIdx}
                        className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 bg-white dark:bg-[#151013]"
                      >
                        <div className="text-slate-700 dark:text-stone-200">
                          <span>{row.label}</span>
                          {row.note && (
                            <span
                              className={`ms-2 text-xs font-medium ${
                                row.isExempt
                                  ? 'text-emerald-700 dark:text-emerald-300'
                                  : 'text-slate-500 dark:text-stone-400'
                              }`}
                            >
                              ({row.note})
                            </span>
                          )}
                        </div>
                        <span
                          dir="ltr"
                          className={`font-semibold tabular-nums ${
                            row.isExempt
                              ? 'text-slate-400 dark:text-stone-500'
                              : row.isDeduction
                              ? 'text-rose-700 dark:text-rose-300'
                              : 'text-slate-900 dark:text-white'
                          }`}
                        >
                          {row.isExempt
                            ? `${formatCurrency(row.amount, currencySymbol)} (0.00)`
                            : `${row.isDeduction ? '-' : ''}${formatCurrency(
                                row.amount,
                                currencySymbol
                              )}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Nisab & Exemption Footer Note */}
            <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-[#1E0C13] border border-emerald-200 dark:border-[#4A1525] text-xs text-slate-700 dark:text-stone-300 space-y-1.5">
              <div className="tabular-nums">
                <strong>{t.nisabBenchmarkLabel}:</strong>{' '}
                <span dir="ltr">
                  {formatCurrency(breakdown.nisabThreshold, currencySymbol)}
                </span>{' '}
                ({state.nisabStandard === 'silver' ? '595g' : '85g'}) ·{' '}
                <strong>{t.schoolRuleLabel}:</strong>{' '}
                {state.includePersonalJewelry ? t.hanafiRuleBtn : t.shafiiRuleBtn}
              </div>
              <div>{t.receiptExemptionNote}</div>
            </div>

            <div className="text-center text-xs text-slate-500 dark:text-stone-400 italic">
              {t.summaryVerseText} ({t.summaryVerseRef})
            </div>
          </div>
          </div>
        </div>

        {/* Bottom Close Bar (Hidden in Print) */}
        <div className="px-5 py-3.5 bg-emerald-50/70 dark:bg-[#1E0C13] border-t border-emerald-200 dark:border-[#4A1525] flex items-center justify-end gap-2.5 print:hidden shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 dark:bg-[#881337] dark:hover:bg-[#9F1239] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
