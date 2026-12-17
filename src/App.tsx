import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { NisabBanner } from './components/NisabBanner';
import { GoldSilverSection } from './components/GoldSilverSection';
import { PropertySection } from './components/PropertySection';
import { CashSection } from './components/CashSection';
import { BusinessSection } from './components/BusinessSection';
import { InvestmentsSection } from './components/InvestmentsSection';
import { LiabilitiesSection } from './components/LiabilitiesSection';
import { ResultsSummary } from './components/ResultsSummary';
import { TeachingsModal } from './components/TeachingsModal';
import { AsnafDistributorModal } from './components/AsnafDistributorModal';
import { PrintableReceiptModal } from './components/PrintableReceiptModal';
import { FaqAccordion } from './components/FaqAccordion';
import {
  ZakatState,
  GoldPurity,
  NisabStandard,
  Language,
  ThemeMode,
} from './types';
import { CURRENCIES } from './data/currencies';
import { calculateZakat } from './utils/zakatCalculator';
import {
  LiveMetalRates,
  fetchOfficialMetalRates,
  computePerGramPricesForCurrency,
} from './utils/metalPrices';
import { TRANSLATIONS } from './i18n/translations';
import { ShieldCheck } from 'lucide-react';

const INITIAL_STATE: ZakatState = {
  currency: 'USD',
  weightUnit: 'grams',
  nisabStandard: 'silver',
  calendarType: 'lunar',
  customGoldPricePerGram: 119.70,
  customSilverPricePerGram: 1.45,
  includePersonalJewelry: true,

  // Cash
  cashInHand: 0,
  bankSavings: 0,
  foreignCurrencyValue: 0,
  moneyLentExpectedBack: 0,
  otherLiquidFunds: 0,

  // Gold
  goldItems: [
    {
      id: 'g-1',
      description: 'Gold Jewelry / Coins',
      weight: 0,
      purity: '22k',
      isPersonalJewelry: true,
    },
  ],

  // Silver
  silverItems: [
    {
      id: 's-1',
      description: 'Silver Jewelry / Coins',
      weight: 0,
      isPersonalJewelry: false,
    },
  ],

  // Real Estate & Property
  primaryResidenceValue: 0,
  rentalIncomeReceived: 0,
  propertyForResaleMarketValue: 0,
  vacantLandForSaleValue: 0,
  vacantLandPersonalUseValue: 0,

  // Business
  businessInventoryWholesale: 0,
  businessRawMaterials: 0,
  businessGoodsInTransit: 0,
  businessReceivablesDue: 0,
  businessCash: 0,
  businessPendingPayouts: 0,
  businessFixedAssetsValue: 0,

  // Investments
  sharesShortTermTrading: 0,
  sharesLongTermPassive: 0,
  cryptoValue: 0,
  accessibleRetirementFunds: 0,
  otherInvestments: 0,

  // Liabilities
  billsAndUtilitiesDue: 0,
  creditCardsDueNow: 0,
  shortTermDebtInstallmentsDue: 0,
  unpaidSalariesOrRentDue: 0,
  businessPayablesDue: 0,
};

const ALL_NUMERIC_FIELDS: (keyof ZakatState)[] = [
  // 1. Cash
  'cashInHand',
  'bankSavings',
  'moneyLentExpectedBack',
  'foreignCurrencyValue',
  // 3. Real Estate
  'primaryResidenceValue',
  'rentalIncomeReceived',
  'propertyForResaleMarketValue',
  'vacantLandForSaleValue',
  'vacantLandPersonalUseValue',
  // 4. Business
  'businessInventoryWholesale',
  'businessRawMaterials',
  'businessGoodsInTransit',
  'businessReceivablesDue',
  'businessCash',
  'businessPendingPayouts',
  'businessFixedAssetsValue',
  // 5. Investments
  'sharesShortTermTrading',
  'sharesLongTermPassive',
  'cryptoValue',
  'accessibleRetirementFunds',
  // 6. Liabilities
  'billsAndUtilitiesDue',
  'creditCardsDueNow',
  'shortTermDebtInstallmentsDue',
  'businessPayablesDue',
];

export default function App() {
  const [state, setState] = useState<ZakatState>(INITIAL_STATE);
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<ThemeMode>('bright');

  // Official live gold & silver price state
  const [liveRates, setLiveRates] = useState<LiveMetalRates | null>(null);
  const [isFetchingMetalPrices, setIsFetchingMetalPrices] = useState(false);

  const currencyRef = useRef(state.currency);

  useEffect(() => {
    currencyRef.current = state.currency;
  }, [state.currency]);

  // Raw string inputs
  const [rawInputs, setRawInputs] = useState<Record<string, string>>({});
  const [rawMetalWeights, setRawMetalWeights] = useState<Record<string, string>>({});

  // Independent per-subsection confirmation state (never resets other fields!)
  const [confirmedFields, setConfirmedFields] = useState<Record<string, boolean>>({});
  const [confirmedMetalItems, setConfirmedMetalItems] = useState<Record<string, boolean>>({});

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [metalItemErrors, setMetalItemErrors] = useState<Record<string, string>>({});
  const [printError, setPrintError] = useState<string>('');

  // Modals
  const [isTeachingsOpen, setIsTeachingsOpen] = useState(false);
  const [isAsnafOpen, setIsAsnafOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  const t = TRANSLATIONS[language];

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language === 'ur' ? 'ur' : 'en';
  }, [language]);

  const syncOfficialPrices = useCallback(async (targetCurrency?: string) => {
    setIsFetchingMetalPrices(true);
    try {
      const rates = await fetchOfficialMetalRates();
      setLiveRates(rates);

      const codeToApply = targetCurrency || currencyRef.current;
      const perGram = computePerGramPricesForCurrency(rates, codeToApply);
      if (perGram) {
        setState((prev) => ({
          ...prev,
          customGoldPricePerGram: perGram.goldPerGram,
          customSilverPricePerGram: perGram.silverPerGram,
        }));
      }
    } catch {
      // Keep currency baseline rates if network is offline
    } finally {
      setIsFetchingMetalPrices(false);
    }
  }, []);

  // Automatically press Sync on every website open or browser refresh
  useEffect(() => {
    void syncOfficialPrices(currencyRef.current);
  }, [syncOfficialPrices]);

  const activeCurrency = useMemo(() => {
    return CURRENCIES.find((c) => c.code === state.currency) || CURRENCIES[0];
  }, [state.currency]);

  const handleCurrencyChange = (code: string) => {
    const livePerGram = liveRates
      ? computePerGramPricesForCurrency(liveRates, code)
      : null;
    const found = CURRENCIES.find((c) => c.code === code);

    setState((prev) => ({
      ...prev,
      currency: code,
      customGoldPricePerGram:
        livePerGram?.goldPerGram ??
        found?.goldPricePerGram ??
        prev.customGoldPricePerGram,
      customSilverPricePerGram:
        livePerGram?.silverPerGram ??
        found?.silverPricePerGram ??
        prev.customSilverPricePerGram,
    }));

    void syncOfficialPrices(code);
  };

  // Editing one field ONLY un-confirms THAT single field
  const handleRawChange = (field: keyof ZakatState, raw: string) => {
    const parsed = parseFloat(raw);
    const numericVal =
      raw.trim() === '' || isNaN(parsed) ? 0 : Math.max(0, parsed);

    setRawInputs((prev) => ({ ...prev, [field]: raw }));
    setState((prev) => ({ ...prev, [field]: numericVal }));

    setConfirmedFields((prev) => ({ ...prev, [field]: false }));
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setPrintError('');
  };

  const handleConfirmField = (field: keyof ZakatState) => {
    const raw = (rawInputs[field] ?? '').trim();
    if (raw === '') {
      // If user clicks Confirm on an empty box, confirm 0 cleanly
      setRawInputs((prev) => ({ ...prev, [field]: '0' }));
      setState((prev) => ({ ...prev, [field]: 0 }));
    } else if (isNaN(parseFloat(raw)) || parseFloat(raw) < 0) {
      setFieldErrors((prev) => ({ ...prev, [field]: t.requiredError }));
      return;
    }

    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setConfirmedFields((prev) => ({ ...prev, [field]: true }));
    setPrintError('');
  };

  const handleEditField = (field: keyof ZakatState) => {
    setConfirmedFields((prev) => ({ ...prev, [field]: false }));
    setPrintError('');
  };

  // Metal Items Handlers (independent per item)
  const handleAddGoldItem = () => {
    const id = `g-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      goldItems: [
        ...prev.goldItems,
        {
          id,
          description: '',
          weight: 0,
          purity: '22k',
          isPersonalJewelry: true,
        },
      ],
    }));
    setPrintError('');
  };

  const handleRemoveGoldItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      goldItems: prev.goldItems.filter((item) => item.id !== id),
    }));
    setConfirmedMetalItems((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setMetalItemErrors((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleUpdateGoldItem = (
    id: string,
    field: 'description' | 'weight' | 'purity' | 'isPersonalJewelry',
    value: string | number | boolean
  ) => {
    setState((prev) => ({
      ...prev,
      goldItems: prev.goldItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
    if (field !== 'description') {
      setConfirmedMetalItems((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleAddSilverItem = () => {
    const id = `s-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      silverItems: [
        ...prev.silverItems,
        {
          id,
          description: '',
          weight: 0,
          isPersonalJewelry: false,
        },
      ],
    }));
    setPrintError('');
  };

  const handleRemoveSilverItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      silverItems: prev.silverItems.filter((item) => item.id !== id),
    }));
    setConfirmedMetalItems((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setMetalItemErrors((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleUpdateSilverItem = (
    id: string,
    field: 'description' | 'weight' | 'isPersonalJewelry',
    value: string | number | boolean
  ) => {
    setState((prev) => ({
      ...prev,
      silverItems: prev.silverItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
    if (field !== 'description') {
      setConfirmedMetalItems((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleMetalWeightRawChange = (
    type: 'gold' | 'silver',
    id: string,
    raw: string
  ) => {
    const parsed = parseFloat(raw);
    const weightVal = raw.trim() === '' || isNaN(parsed) ? 0 : Math.max(0, parsed);
    setRawMetalWeights((prev) => ({ ...prev, [id]: raw }));

    if (type === 'gold') {
      setState((prev) => ({
        ...prev,
        goldItems: prev.goldItems.map((item) =>
          item.id === id ? { ...item, weight: weightVal } : item
        ),
      }));
    } else {
      setState((prev) => ({
        ...prev,
        silverItems: prev.silverItems.map((item) =>
          item.id === id ? { ...item, weight: weightVal } : item
        ),
      }));
    }

    setConfirmedMetalItems((prev) => ({ ...prev, [id]: false }));
    setMetalItemErrors((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setPrintError('');
  };

  const handleConfirmMetalItem = (id: string) => {
    const raw = (rawMetalWeights[id] ?? '').trim();
    if (raw === '') {
      setRawMetalWeights((prev) => ({ ...prev, [id]: '0' }));
      setState((prev) => ({
        ...prev,
        goldItems: prev.goldItems.map((i) => (i.id === id ? { ...i, weight: 0 } : i)),
        silverItems: prev.silverItems.map((i) => (i.id === id ? { ...i, weight: 0 } : i)),
      }));
    } else if (isNaN(parseFloat(raw)) || parseFloat(raw) < 0) {
      setMetalItemErrors((prev) => ({ ...prev, [id]: t.requiredError }));
      return;
    }
    setMetalItemErrors((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setConfirmedMetalItems((prev) => ({ ...prev, [id]: true }));
    setPrintError('');
  };

  const handleEditMetalItem = (id: string) => {
    setConfirmedMetalItems((prev) => ({ ...prev, [id]: false }));
    setPrintError('');
  };

  // Reset all fields
  const handleReset = () => {
    setState((prev) => ({
      ...INITIAL_STATE,
      currency: prev.currency,
      weightUnit: prev.weightUnit,
      nisabStandard: prev.nisabStandard,
      calendarType: prev.calendarType,
      customGoldPricePerGram: prev.customGoldPricePerGram,
      customSilverPricePerGram: prev.customSilverPricePerGram,
    }));
    setRawInputs({});
    setRawMetalWeights({});
    setConfirmedFields({});
    setConfirmedMetalItems({});
    setFieldErrors({});
    setMetalItemErrors({});
    setPrintError('');
    void syncOfficialPrices(currencyRef.current);
  };

  // Load Example Presets (auto-confirms preset values so user sees live result immediately)
  const handleLoadPreset = (preset: 'salaried' | 'business') => {
    let nextState: ZakatState;
    if (preset === 'salaried') {
      nextState = {
        ...INITIAL_STATE,
        currency: state.currency,
        weightUnit: state.weightUnit,
        nisabStandard: state.nisabStandard,
        calendarType: state.calendarType,
        customGoldPricePerGram: state.customGoldPricePerGram,
        customSilverPricePerGram: state.customSilverPricePerGram,
        cashInHand: 1200,
        bankSavings: 14500,
        moneyLentExpectedBack: 1000,
        goldItems: [
          {
            id: 'g-1',
            description: '22K Family Jewelry',
            weight: 45,
            purity: '22k',
            isPersonalJewelry: true,
          },
        ],
        silverItems: [
          {
            id: 's-1',
            description: 'Silver Coins',
            weight: 150,
            isPersonalJewelry: false,
          },
        ],
        primaryResidenceValue: 350000,
        sharesLongTermPassive: 8000,
        cryptoValue: 1500,
        accessibleRetirementFunds: 6000,
        creditCardsDueNow: 850,
        billsAndUtilitiesDue: 450,
        shortTermDebtInstallmentsDue: 500,
      };
    } else {
      nextState = {
        ...INITIAL_STATE,
        currency: state.currency,
        weightUnit: state.weightUnit,
        nisabStandard: state.nisabStandard,
        calendarType: state.calendarType,
        customGoldPricePerGram: state.customGoldPricePerGram,
        customSilverPricePerGram: state.customSilverPricePerGram,
        cashInHand: 3500,
        bankSavings: 28000,
        businessCash: 12000,
        businessInventoryWholesale: 45000,
        businessGoodsInTransit: 8000,
        businessReceivablesDue: 8500,
        businessRawMaterials: 6000,
        businessPendingPayouts: 3200,
        businessFixedAssetsValue: 65000,
        primaryResidenceValue: 420000,
        rentalIncomeReceived: 9600,
        goldItems: [
          {
            id: 'g-1',
            description: '24K Investment Bar',
            weight: 100,
            purity: '24k',
            isPersonalJewelry: false,
          },
        ],
        silverItems: [
          {
            id: 's-1',
            description: 'Silver Coins',
            weight: 0,
            isPersonalJewelry: false,
          },
        ],
        creditCardsDueNow: 2200,
        businessPayablesDue: 7500,
        billsAndUtilitiesDue: 1200,
      };
    }

    setState(nextState);

    const newRawInputs: Record<string, string> = {};
    const newConfirmedFields: Record<string, boolean> = {};

    ALL_NUMERIC_FIELDS.forEach((f) => {
      const val = Number(nextState[f]) || 0;
      if (val > 0) {
        newRawInputs[f] = String(val);
        newConfirmedFields[f] = true;
      }
    });

    const newRawMetals: Record<string, string> = {};
    const newConfirmedMetals: Record<string, boolean> = {};
    nextState.goldItems.forEach((g) => {
      if (g.weight > 0) {
        newRawMetals[g.id] = String(g.weight);
        newConfirmedMetals[g.id] = true;
      }
    });
    nextState.silverItems.forEach((s) => {
      if (s.weight > 0) {
        newRawMetals[s.id] = String(s.weight);
        newConfirmedMetals[s.id] = true;
      }
    });

    setRawInputs(newRawInputs);
    setRawMetalWeights(newRawMetals);
    setConfirmedFields(newConfirmedFields);
    setConfirmedMetalItems(newConfirmedMetals);
    setFieldErrors({});
    setMetalItemErrors({});
    setPrintError('');
  };

  // Build confirmed-only state so NOTHING enters the calculator until confirmed!
  const confirmedState: ZakatState = useMemo(() => {
    const valOrZero = (field: keyof ZakatState): number => {
      return confirmedFields[field] ? (Number(state[field]) || 0) : 0;
    };

    return {
      ...state,
      cashInHand: valOrZero('cashInHand'),
      bankSavings: valOrZero('bankSavings'),
      foreignCurrencyValue: valOrZero('foreignCurrencyValue'),
      moneyLentExpectedBack: valOrZero('moneyLentExpectedBack'),
      otherLiquidFunds: 0,

      goldItems: state.goldItems.map((item) => ({
        ...item,
        weight: confirmedMetalItems[item.id] ? item.weight : 0,
      })),
      silverItems: state.silverItems.map((item) => ({
        ...item,
        weight: confirmedMetalItems[item.id] ? item.weight : 0,
      })),

      primaryResidenceValue: valOrZero('primaryResidenceValue'),
      rentalIncomeReceived: valOrZero('rentalIncomeReceived'),
      propertyForResaleMarketValue: valOrZero('propertyForResaleMarketValue'),
      vacantLandForSaleValue: valOrZero('vacantLandForSaleValue'),
      vacantLandPersonalUseValue: valOrZero('vacantLandPersonalUseValue'),

      businessInventoryWholesale: valOrZero('businessInventoryWholesale'),
      businessRawMaterials: valOrZero('businessRawMaterials'),
      businessGoodsInTransit: valOrZero('businessGoodsInTransit'),
      businessReceivablesDue: valOrZero('businessReceivablesDue'),
      businessCash: valOrZero('businessCash'),
      businessPendingPayouts: valOrZero('businessPendingPayouts'),
      businessFixedAssetsValue: valOrZero('businessFixedAssetsValue'),

      sharesShortTermTrading: valOrZero('sharesShortTermTrading'),
      sharesLongTermPassive: valOrZero('sharesLongTermPassive'),
      cryptoValue: valOrZero('cryptoValue'),
      accessibleRetirementFunds: valOrZero('accessibleRetirementFunds'),
      otherInvestments: 0,

      billsAndUtilitiesDue: valOrZero('billsAndUtilitiesDue'),
      creditCardsDueNow: valOrZero('creditCardsDueNow'),
      shortTermDebtInstallmentsDue: valOrZero('shortTermDebtInstallmentsDue'),
      unpaidSalariesOrRentDue: 0,
      businessPayablesDue: valOrZero('businessPayablesDue'),
    };
  }, [state, confirmedFields, confirmedMetalItems]);

  const breakdown = useMemo(() => calculateZakat(confirmedState), [confirmedState]);

  const allMetalIds = useMemo(
    () => [
      ...state.goldItems.map((i) => i.id),
      ...state.silverItems.map((i) => i.id),
    ],
    [state.goldItems, state.silverItems]
  );

  const filledNumericFields = useMemo(
    () =>
      ALL_NUMERIC_FIELDS.filter(
        (f) => (rawInputs[f] ?? '').trim() !== ''
      ),
    [rawInputs]
  );

  const filledMetalIds = useMemo(
    () =>
      allMetalIds.filter(
        (id) => (rawMetalWeights[id] ?? '').trim() !== ''
      ),
    [allMetalIds, rawMetalWeights]
  );

  const filledItemsCount =
    filledNumericFields.length + filledMetalIds.length;

  const confirmedFilledCount =
    filledNumericFields.filter((f) => confirmedFields[f]).length +
    filledMetalIds.filter((id) => confirmedMetalItems[id]).length;

  const unconfirmedFilledCount = filledItemsCount - confirmedFilledCount;

  // Find first filled-but-unconfirmed (or invalid) entry for smooth scrolling
  const findFirstMissingTarget = (): { boxId: string; inputId: string } | null => {
    for (const f of ALL_NUMERIC_FIELDS) {
      const raw = (rawInputs[f] ?? '').trim();
      if (raw === '') continue;
      if (
        !confirmedFields[f] ||
        isNaN(parseFloat(raw)) ||
        parseFloat(raw) < 0
      ) {
        return { boxId: `box-${f}`, inputId: `field-${f}` };
      }
    }
    for (const id of allMetalIds) {
      const raw = (rawMetalWeights[id] ?? '').trim();
      if (raw === '') continue;
      if (
        !confirmedMetalItems[id] ||
        isNaN(parseFloat(raw)) ||
        parseFloat(raw) < 0
      ) {
        return { boxId: `box-metal-${id}`, inputId: `field-metal-${id}` };
      }
    }
    return null;
  };

  const handleJumpToMissing = () => {
    const target = findFirstMissingTarget();
    if (!target) return;
    const boxEl = document.getElementById(target.boxId);
    const inputEl = document.getElementById(target.inputId);
    if (boxEl) {
      boxEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (inputEl) {
      setTimeout(() => inputEl.focus(), 250);
    }
  };

  // Block Zakat Chalan printing ONLY if the user entered values without confirming them
  const handleAttemptPrintReceipt = () => {
    const nextFieldErrors: Record<string, string> = {};
    const nextMetalErrors: Record<string, string> = {};
    let hasUnfinished = false;

    ALL_NUMERIC_FIELDS.forEach((f) => {
      const raw = (rawInputs[f] ?? '').trim();
      if (raw === '') return;
      if (
        !confirmedFields[f] ||
        isNaN(parseFloat(raw)) ||
        parseFloat(raw) < 0
      ) {
        nextFieldErrors[f] = t.requiredError;
        hasUnfinished = true;
      }
    });

    allMetalIds.forEach((id) => {
      const raw = (rawMetalWeights[id] ?? '').trim();
      if (raw === '') return;
      if (
        !confirmedMetalItems[id] ||
        isNaN(parseFloat(raw)) ||
        parseFloat(raw) < 0
      ) {
        nextMetalErrors[id] = t.requiredError;
        hasUnfinished = true;
      }
    });

    setFieldErrors(nextFieldErrors);
    setMetalItemErrors(nextMetalErrors);

    if (hasUnfinished) {
      setPrintError(t.printIncompleteError);
      handleJumpToMissing();
      return;
    }

    setPrintError('');
    setIsReceiptOpen(true);
  };

  return (
    <div
      dir="ltr"
      className={`min-h-screen flex flex-col bg-[#f6faf7] dark:bg-[#0b080a] text-slate-900 dark:text-stone-100 transition-colors duration-200 ${
        language === 'ur' ? 'font-urdu' : 'font-sans'
      }`}
    >
      {/* Simplified Header */}
      <Header
        language={language}
        onToggleLanguage={() => setLanguage((l) => (l === 'en' ? 'ur' : 'en'))}
        theme={theme}
        onToggleTheme={() =>
          setTheme((th) => (th === 'bright' ? 'dark' : 'bright'))
        }
        onOpenTeachings={() => setIsTeachingsOpen(true)}
        onReset={handleReset}
        t={t}
      />

      {/* Main Single-Page Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Quick Setup & Nisab Banner */}
        <NisabBanner
          currency={state.currency}
          onCurrencyChange={handleCurrencyChange}
          weightUnit={state.weightUnit}
          onWeightUnitChange={(u) =>
            setState((prev) => ({ ...prev, weightUnit: u }))
          }
          nisabStandard={state.nisabStandard}
          onNisabStandardChange={(std: NisabStandard) =>
            setState((prev) => ({ ...prev, nisabStandard: std }))
          }
          currencySymbol={activeCurrency.symbol}
          goldPricePerGram={state.customGoldPricePerGram}
          silverPricePerGram={state.customSilverPricePerGram}
          isFetchingMetalPrices={isFetchingMetalPrices}
          onSyncOfficialPrices={() => void syncOfficialPrices(state.currency)}
          netZakatableWealth={breakdown.netZakatableWealth}
          onLoadPreset={handleLoadPreset}
          t={t}
        />

        {/* Content Layout: Left Form Columns (8), Right Calculator Summary (4) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <CashSection
              confirmedState={confirmedState}
              confirmedTotal={breakdown.cashTotal}
              currencySymbol={activeCurrency.symbol}
              rawInputs={rawInputs}
              confirmedFields={confirmedFields}
              fieldErrors={fieldErrors}
              onRawChange={handleRawChange}
              onConfirmField={handleConfirmField}
              onEditField={handleEditField}
              t={t}
            />

            <GoldSilverSection
              state={state}
              confirmedTotal={breakdown.goldTotal + breakdown.silverTotal}
              currencySymbol={activeCurrency.symbol}
              rawMetalWeights={rawMetalWeights}
              confirmedMetalItems={confirmedMetalItems}
              metalItemErrors={metalItemErrors}
              onAddGoldItem={handleAddGoldItem}
              onRemoveGoldItem={handleRemoveGoldItem}
              onUpdateGoldItem={handleUpdateGoldItem}
              onAddSilverItem={handleAddSilverItem}
              onRemoveSilverItem={handleRemoveSilverItem}
              onUpdateSilverItem={handleUpdateSilverItem}
              onMetalWeightRawChange={handleMetalWeightRawChange}
              onConfirmMetalItem={handleConfirmMetalItem}
              onEditMetalItem={handleEditMetalItem}
              onTogglePersonalJewelry={(include) =>
                setState((prev) => ({
                  ...prev,
                  includePersonalJewelry: include,
                }))
              }
              t={t}
            />

            <PropertySection
              confirmedState={confirmedState}
              confirmedTotal={breakdown.realEstateTotal}
              currencySymbol={activeCurrency.symbol}
              rawInputs={rawInputs}
              confirmedFields={confirmedFields}
              fieldErrors={fieldErrors}
              onRawChange={handleRawChange}
              onConfirmField={handleConfirmField}
              onEditField={handleEditField}
              t={t}
            />

            <BusinessSection
              confirmedState={confirmedState}
              confirmedTotal={breakdown.businessTotal}
              currencySymbol={activeCurrency.symbol}
              rawInputs={rawInputs}
              confirmedFields={confirmedFields}
              fieldErrors={fieldErrors}
              onRawChange={handleRawChange}
              onConfirmField={handleConfirmField}
              onEditField={handleEditField}
              t={t}
            />

            <InvestmentsSection
              confirmedState={confirmedState}
              confirmedTotal={breakdown.investmentsTotal}
              currencySymbol={activeCurrency.symbol}
              rawInputs={rawInputs}
              confirmedFields={confirmedFields}
              fieldErrors={fieldErrors}
              onRawChange={handleRawChange}
              onConfirmField={handleConfirmField}
              onEditField={handleEditField}
              t={t}
            />

            <LiabilitiesSection
              confirmedState={confirmedState}
              confirmedTotal={breakdown.totalLiabilities}
              currencySymbol={activeCurrency.symbol}
              rawInputs={rawInputs}
              confirmedFields={confirmedFields}
              fieldErrors={fieldErrors}
              onRawChange={handleRawChange}
              onConfirmField={handleConfirmField}
              onEditField={handleEditField}
              t={t}
            />

            <FaqAccordion t={t} />
          </div>

          {/* Sticky Right Calculator Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-6">
            <ResultsSummary
              breakdown={breakdown}
              currencySymbol={activeCurrency.symbol}
              calendarType={state.calendarType}
              filledItemsCount={filledItemsCount}
              confirmedFilledCount={confirmedFilledCount}
              unconfirmedFilledCount={unconfirmedFilledCount}
              printError={printError}
              onJumpToMissing={handleJumpToMissing}
              onOpenAsnaf={() => setIsAsnafOpen(true)}
              onPrintReceipt={handleAttemptPrintReceipt}
              t={t}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-emerald-950 dark:bg-[#140409] text-emerald-100/80 dark:text-stone-300 border-t border-emerald-800 dark:border-[#4A1525] text-xs py-8 mt-12 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-emerald-800/70 dark:border-[#3D121F] pb-5">
            <div className="flex flex-wrap items-center gap-2 text-center sm:text-start">
              <span className="font-arabic text-amber-300 text-lg">
                وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ
              </span>
              <span aria-hidden="true" className="text-emerald-600 dark:text-stone-600">
                ·
              </span>
              <span>{t.footerVerse}</span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <button
                type="button"
                onClick={() => setIsTeachingsOpen(true)}
                className="hover:text-amber-300 transition-colors cursor-pointer"
              >
                {t.teachingsBtn}
              </button>
              <button
                type="button"
                onClick={() => setIsAsnafOpen(true)}
                className="hover:text-amber-300 transition-colors cursor-pointer"
              >
                {t.asnafBtn}
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-emerald-200/70 dark:text-stone-400">
            <p>{t.footerDisclaimer}</p>
            <p className="flex items-center gap-1.5 text-emerald-200 dark:text-amber-300 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.footerVerified}</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <TeachingsModal
        isOpen={isTeachingsOpen}
        onClose={() => setIsTeachingsOpen(false)}
        t={t}
      />

      <AsnafDistributorModal
        isOpen={isAsnafOpen}
        onClose={() => setIsAsnafOpen(false)}
        zakatDue={breakdown.zakatDue}
        currencySymbol={activeCurrency.symbol}
        t={t}
      />

      <PrintableReceiptModal
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
        state={confirmedState}
        breakdown={breakdown}
        currencySymbol={activeCurrency.symbol}
        language={language}
        theme={theme}
        t={t}
      />
    </div>
  );
}
