import {
  ZakatState,
  CategoryBreakdown,
  WeightUnit,
  GoldPurity,
} from '../types';
import {
  TOLA_IN_GRAMS,
  TROY_OZ_IN_GRAMS,
  GOLD_NISAB_GRAMS,
  SILVER_NISAB_GRAMS,
  GOLD_PURITY_MULTIPLIERS,
} from '../data/currencies';

export function convertWeightToGrams(weight: number, unit: WeightUnit): number {
  if (isNaN(weight) || weight <= 0) return 0;
  switch (unit) {
    case 'tolas':
      return weight * TOLA_IN_GRAMS;
    case 'oz':
      return weight * TROY_OZ_IN_GRAMS;
    case 'grams':
    default:
      return weight;
  }
}

export function convertGramsToUnit(grams: number, unit: WeightUnit): number {
  if (isNaN(grams) || grams <= 0) return 0;
  switch (unit) {
    case 'tolas':
      return grams / TOLA_IN_GRAMS;
    case 'oz':
      return grams / TROY_OZ_IN_GRAMS;
    case 'grams':
    default:
      return grams;
  }
}

export function calculateGoldValue(
  weight: number,
  unit: WeightUnit,
  purity: GoldPurity,
  pricePerGram24K: number,
  isPersonalJewelry: boolean,
  includePersonalJewelry: boolean
): { pureGrams: number; value: number } {
  if (!includePersonalJewelry && isPersonalJewelry) {
    return { pureGrams: 0, value: 0 };
  }
  const grams = convertWeightToGrams(weight, unit);
  const multiplier = GOLD_PURITY_MULTIPLIERS[purity] || 1;
  const pureGrams = grams * multiplier;
  const value = pureGrams * pricePerGram24K;
  return { pureGrams, value };
}

export function calculateSilverValue(
  weight: number,
  unit: WeightUnit,
  pricePerGram: number,
  isPersonalJewelry: boolean,
  includePersonalJewelry: boolean
): { grams: number; value: number } {
  if (!includePersonalJewelry && isPersonalJewelry) {
    return { grams: 0, value: 0 };
  }
  const grams = convertWeightToGrams(weight, unit);
  const value = grams * pricePerGram;
  return { grams, value };
}

export function calculateZakat(state: ZakatState): CategoryBreakdown {
  // 1. Cash & Liquid Assets
  const cashTotal =
    (Number(state.cashInHand) || 0) +
    (Number(state.bankSavings) || 0) +
    (Number(state.foreignCurrencyValue) || 0) +
    (Number(state.moneyLentExpectedBack) || 0) +
    (Number(state.otherLiquidFunds) || 0);

  // 2. Gold
  let goldTotal = 0;
  state.goldItems.forEach((item) => {
    const { value } = calculateGoldValue(
      item.weight,
      state.weightUnit,
      item.purity,
      state.customGoldPricePerGram,
      item.isPersonalJewelry,
      state.includePersonalJewelry
    );
    goldTotal += value;
  });

  // 3. Silver
  let silverTotal = 0;
  state.silverItems.forEach((item) => {
    const { value } = calculateSilverValue(
      item.weight,
      state.weightUnit,
      state.customSilverPricePerGram,
      item.isPersonalJewelry,
      state.includePersonalJewelry
    );
    silverTotal += value;
  });

  // 4. Real Estate & Property
  // Notice: Primary residence & personal land are EXEMPT (0)
  const realEstateTotal =
    (Number(state.rentalIncomeReceived) || 0) +
    (Number(state.propertyForResaleMarketValue) || 0) +
    (Number(state.vacantLandForSaleValue) || 0);

  // 5. Business Assets
  // Notice: Fixed assets (vehicles, factory machines, furniture) are EXEMPT (0)
  const businessTotal =
    (Number(state.businessInventoryWholesale) || 0) +
    (Number(state.businessRawMaterials) || 0) +
    (Number(state.businessGoodsInTransit) || 0) +
    (Number(state.businessReceivablesDue) || 0) +
    (Number(state.businessCash) || 0) +
    (Number(state.businessPendingPayouts) || 0);

  // 6. Investments & Shares
  // Notice: Long-term shares only 30% zakatable as per standard AAOIFI rule
  const investmentsTotal =
    (Number(state.sharesShortTermTrading) || 0) +
    (Number(state.sharesLongTermPassive) || 0) * 0.3 +
    (Number(state.cryptoValue) || 0) +
    (Number(state.accessibleRetirementFunds) || 0) +
    (Number(state.otherInvestments) || 0);

  // Gross Assets
  const grossAssets =
    cashTotal +
    goldTotal +
    silverTotal +
    realEstateTotal +
    businessTotal +
    investmentsTotal;

  // 7. Deductible Liabilities & Debts Due
  const totalLiabilities =
    (Number(state.billsAndUtilitiesDue) || 0) +
    (Number(state.creditCardsDueNow) || 0) +
    (Number(state.shortTermDebtInstallmentsDue) || 0) +
    (Number(state.unpaidSalariesOrRentDue) || 0) +
    (Number(state.businessPayablesDue) || 0);

  // Net Zakatable Wealth
  const netZakatableWealth = Math.max(0, grossAssets - totalLiabilities);

  // Nisab threshold based on standard
  const nisabThreshold =
    state.nisabStandard === 'silver'
      ? SILVER_NISAB_GRAMS * state.customSilverPricePerGram
      : GOLD_NISAB_GRAMS * state.customGoldPricePerGram;

  // Hawl Rate: Lunar year = 2.5%, Solar year = 2.577% (AAOIFI Standard)
  const zakatRate = state.calendarType === 'solar' ? 0.02577 : 0.025;

  const isEligible = netZakatableWealth >= nisabThreshold && netZakatableWealth > 0;
  const zakatDue = isEligible ? netZakatableWealth * zakatRate : 0;

  return {
    cashTotal,
    goldTotal,
    silverTotal,
    realEstateTotal,
    businessTotal,
    investmentsTotal,
    grossAssets,
    totalLiabilities,
    netZakatableWealth,
    nisabThreshold,
    isEligibleForZakat: isEligible ? 1 : 0,
    zakatRate,
    zakatDue,
  };
}

export function formatCurrency(amount: number, symbol: string): string {
  if (isNaN(amount)) return `${symbol}0.00`;
  return `${symbol}${amount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
