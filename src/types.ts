export type Language = 'en' | 'ur';

export type ThemeMode = 'bright' | 'dark';

export type SectionId =
  | 'cash'
  | 'metals'
  | 'property'
  | 'business'
  | 'investments'
  | 'liabilities';

export type WeightUnit = 'grams' | 'tolas' | 'oz';

export type GoldPurity = '24k' | '22k' | '21k' | '18k';

export type NisabStandard = 'silver' | 'gold';

export type CalendarType = 'lunar' | 'solar'; // Lunar is 2.5%, Solar is 2.577% (AAOIFI Standard)

export interface Currency {
  code: string;
  symbol: string;
  name: string;
  goldPricePerGram: number; // default indicative 24K price
  silverPricePerGram: number; // default indicative pure silver price
}

export interface ZakatState {
  // Settings
  currency: string;
  weightUnit: WeightUnit;
  nisabStandard: NisabStandard;
  calendarType: CalendarType;
  customGoldPricePerGram: number;
  customSilverPricePerGram: number;
  includePersonalJewelry: boolean; // Hanafi (true) vs Shafi'i/Hanbali/Maliki (false)

  // 1. Cash & Liquid Assets
  cashInHand: number;
  bankSavings: number;
  foreignCurrencyValue: number;
  moneyLentExpectedBack: number; // Strong debt receivable
  otherLiquidFunds: number;

  // 2. Gold & Precious Metals
  goldItems: {
    id: string;
    description: string;
    weight: number;
    purity: GoldPurity;
    isPersonalJewelry: boolean;
  }[];

  // 3. Silver
  silverItems: {
    id: string;
    description: string;
    weight: number;
    isPersonalJewelry: boolean;
  }[];

  // 4. Real Estate & Property
  primaryResidenceValue: number; // strictly exempt, shown for clarity
  rentalIncomeReceived: number; // unspent rental income in bank or cash
  propertyForResaleMarketValue: number; // speculative property held for flipping
  vacantLandForSaleValue: number; // land held for investment/sale
  vacantLandPersonalUseValue: number; // exempt

  // 5. Business Assets (Urud al-Tijarah)
  businessInventoryWholesale: number;
  businessRawMaterials: number;
  businessGoodsInTransit: number; // Paid supplier advances & stock in transit
  businessReceivablesDue: number;
  businessCash: number;
  businessPendingPayouts: number; // Online store payouts & refundable security deposits
  businessFixedAssetsValue: number; // exempt (machinery, vehicles, equipment)

  // 6. Shares, Investments & Retirement
  sharesShortTermTrading: number; // 100% zakatable
  sharesLongTermPassive: number; // ~30% zakatable (AAOIFI proxy)
  cryptoValue: number;
  accessibleRetirementFunds: number; // after early penalty and tax
  otherInvestments: number;

  // 7. Deductible Liabilities & Immediate Debts
  billsAndUtilitiesDue: number;
  creditCardsDueNow: number;
  shortTermDebtInstallmentsDue: number; // loans due within the current lunar year
  unpaidSalariesOrRentDue: number;
  businessPayablesDue: number;
}

export interface CategoryBreakdown {
  cashTotal: number;
  goldTotal: number;
  silverTotal: number;
  realEstateTotal: number;
  businessTotal: number;
  investmentsTotal: number;
  grossAssets: number;
  totalLiabilities: number;
  netZakatableWealth: number;
  nisabThreshold: number;
  isEligibleForZakat: number; // > 0 if eligible
  zakatRate: number; // 0.025 or 0.02577
  zakatDue: number;
}

export interface IslamicReference {
  id: string;
  topic: string;
  sourceType: 'Quran' | 'Hadith' | 'Fiqh Consensus';
  reference: string;
  arabicText?: string;
  transliteration?: string;
  translation: string;
  explanation: string;
}

export interface AsnafRecipient {
  id: string;
  nameArabic: string;
  nameTransliterated: string;
  nameEnglish: string;
  description: string;
  modernExamples: string;
  quranReference: string;
}
