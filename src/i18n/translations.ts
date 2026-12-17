import { Language } from '../types';

export interface FieldDetailCopy {
  title: string;
  shortDesc: string;
  whatIsIt: string;
  islamicRuling: string;
  example?: string;
}

export interface TranslationBundle {
  // Global & Header
  appTitle: string;
  appSubtitle: string;
  pillarTag: string;
  langToggleLabel: string;
  themeBrightLabel: string;
  themeDarkLabel: string;
  teachingsBtn: string;
  asnafBtn: string;
  resetBtn: string;
  exampleSalaried: string;
  exampleBusiness: string;
  examplesLabel: string;

  // Quick Setup Bar
  quickSetupTitle: string;
  currencyLabel: string;
  currencySearchPlaceholder: string;
  noCurrencyMatch: string;
  weightUnitLabel: string;
  unitGrams: string;
  unitTolas: string;
  unitOz: string;
  advancedSettingsBtn: string;
  calendarLabel: string;
  lunarLabel: string;
  solarLabel: string;

  // Common Form & Validation Controls
  moreDetails: string;
  hideDetails: string;
  whatItMeansLabel: string;
  islamicRulingLabel: string;
  exampleLabel: string;
  confirmBtn: string;
  confirmedLabel: string;
  editBtn: string;
  compulsoryBadge: string;
  exemptOptionalBadge: string;
  compulsoryPlaceholder: string;
  optionalPlaceholder: string;
  requiredError: string;
  sectionMissingError: string;
  finalConfirmBtnPrefix: string;
  sectionConfirmedBanner: string;
  confirmedCountLabel: string;
  compulsoryHelper: string;
  exemptHelper: string;
  zakatableZeroNote: string;

  // Nisab Banner
  nisabTitle: string;
  nisabSilverLabel: string;
  nisabGoldLabel: string;
  nisabSilverBtn: string;
  nisabGoldBtn: string;
  nisabQualifyingText: string;
  metalPricesBtn: string;
  nisabEligibleMsg: string;
  nisabBelowMsg: string;
  nisabWhyBtn: string;
  nisabScholarTitle: string;
  nisabSilverExplain: string;
  nisabGoldExplain: string;
  nisabRefNote: string;
  adjustMetalTitle: string;
  marketRatesNote: string;
  goldPricePerGramLabel: string;
  silverPricePerGramLabel: string;
  officialRateLabel: string;
  refreshOfficialPriceBtn: string;
  refreshingPriceLabel: string;
  useOfficialRateBtn: string;
  officialPriceUnavailableNote: string;

  // Section 1: Cash
  cashTitle: string;
  cashSubtitle: string;
  cashSubtotal: string;
  cashFields: {
    cashInHand: FieldDetailCopy;
    bankSavings: FieldDetailCopy;
    moneyLentExpectedBack: FieldDetailCopy;
    foreignCurrencyValue: FieldDetailCopy;
  };

  // Section 2: Gold & Silver
  metalsTitle: string;
  metalsSubtitle: string;
  metalsSubtotal: string;
  fiqhJewelryBtn: string;
  fiqhJewelryTitle: string;
  fiqhHanafiText: string;
  fiqhJumhoorText: string;
  jewelryRuleLabel: string;
  hanafiRuleBtn: string;
  shafiiRuleBtn: string;
  goldSubTitle: string;
  silverSubTitle: string;
  addGoldBtn: string;
  addSilverBtn: string;
  itemDescLabel: string;
  weightLabel: string;
  purityLabel: string;
  personalWearLabel: string;
  personalWearCheck: string;
  pureGramsLabel: string;
  totalGramsLabel: string;
  removeBtn: string;
  goldMoreDetails: {
    whatIsIt: string;
    islamicRuling: string;
  };
  silverMoreDetails: {
    whatIsIt: string;
    islamicRuling: string;
  };
  goldPlaceholder: string;
  silverPlaceholder: string;
  purityOptions: {
    '24k': string;
    '22k': string;
    '21k': string;
    '18k': string;
  };

  // Section 3: Real Estate & Housing
  propertyTitle: string;
  propertySubtitle: string;
  propertySubtotal: string;
  fiqhPropertyBtn: string;
  fiqhPropertyTitle: string;
  fiqhPropertyPoints: string[];
  zakatDueOnThis: string;
  propertyFields: {
    primaryResidenceValue: FieldDetailCopy;
    rentalIncomeReceived: FieldDetailCopy;
    propertyForResaleMarketValue: FieldDetailCopy;
    vacantLandForSaleValue: FieldDetailCopy;
    vacantLandPersonalUseValue: FieldDetailCopy;
  };

  // Section 4: Business Merchandise
  businessTitle: string;
  businessSubtitle: string;
  businessSubtotal: string;
  fiqhBusinessBtn: string;
  fiqhBusinessTitle: string;
  fiqhBusinessPoints: string[];
  businessFields: {
    businessInventoryWholesale: FieldDetailCopy;
    businessRawMaterials: FieldDetailCopy;
    businessGoodsInTransit: FieldDetailCopy;
    businessReceivablesDue: FieldDetailCopy;
    businessCash: FieldDetailCopy;
    businessPendingPayouts: FieldDetailCopy;
    businessFixedAssetsValue: FieldDetailCopy;
  };

  // Section 5: Investments
  investmentsTitle: string;
  investmentsSubtitle: string;
  investmentsSubtotal: string;
  fiqhInvestmentsBtn: string;
  fiqhInvestmentsTitle: string;
  fiqhInvestmentsPoints: string[];
  zakatable30Note: string;
  investmentFields: {
    sharesShortTermTrading: FieldDetailCopy;
    sharesLongTermPassive: FieldDetailCopy;
    cryptoValue: FieldDetailCopy;
    accessibleRetirementFunds: FieldDetailCopy;
  };

  // Section 6: Liabilities
  liabilitiesTitle: string;
  liabilitiesSubtitle: string;
  liabilitiesSubtotal: string;
  fiqhLiabilitiesBtn: string;
  fiqhLiabilitiesTitle: string;
  fiqhLiabilitiesPoints: string[];
  liabilityFields: {
    billsAndUtilitiesDue: FieldDetailCopy;
    creditCardsDueNow: FieldDetailCopy;
    shortTermDebtInstallmentsDue: FieldDetailCopy;
    businessPayablesDue: FieldDetailCopy;
  };

  // Right Summary Card
  summaryHeader: string;
  totalZakatPayable: string;
  summaryEligibleText: string;
  summaryBelowText: string;
  grossAssetsLabel: string;
  lessLiabilitiesLabel: string;
  netWealthLabel: string;
  nisabBenchmarkLabel: string;
  nisabMeterLabel: string;
  itemsConfirmedLabel: string;
  confirmedOnlyNotice: string;
  printIncompleteError: string;
  jumpToMissingBtn: string;
  allocateAsnafBtn: string;
  printSummaryBtn: string;
  assetsBreakdownTitle: string;
  breakdownCash: string;
  breakdownGold: string;
  breakdownSilver: string;
  breakdownProperty: string;
  breakdownBusiness: string;
  breakdownInvestments: string;
  summaryVerseText: string;
  summaryVerseRef: string;

  // Modals & FAQ & Footer
  teachingsModalTitle: string;
  teachingsModalSubtitle: string;
  filterAll: string;
  filterQuran: string;
  filterHadith: string;
  filterFiqh: string;
  filterIneligible: string;
  ineligibleTitle: string;
  ineligibleDesc: string;
  translationLabel: string;
  applicationLabel: string;
  closeBtn: string;

  asnafModalTitle: string;
  asnafModalSubtitle: string;
  totalCalculatedZakat: string;
  allocatedLabel: string;
  remainingLabel: string;
  splitEquallyBtn: string;
  examplesPrefix: string;
  allocateLabel: string;
  asnafFooterNote: string;
  donePlanningBtn: string;

  receiptHeaderTitle: string;
  receiptTitle: string;
  receiptSubtitle: string;
  printSavePdfBtn: string;
  downloadChalanBtn: string;
  downloadImageBtn: string;
  exportingLabel: string;
  assessmentDateLabel: string;
  chalanRefLabel: string;
  nisabBasisLabel: string;
  calendarBasisLabel: string;
  schoolRuleLabel: string;
  fardhPayableLabel: string;
  rateAppliedLabel: string;
  calculationFormulaLabel: string;
  assetLiabilityTableTitle: string;
  categoryCol: string;
  valueCol: string;
  exemptStatusLabel: string;
  zakatableStatusLabel: string;
  receiptExemptionNote: string;

  faqTitle: string;
  faqSourceLabel: string;
  faqs: { question: string; answer: string; source: string }[];

  footerVerse: string;
  footerDisclaimer: string;
  footerVerified: string;

  // Teachings data in active language
  references: {
    id: string;
    topic: string;
    sourceType: 'Quran' | 'Hadith' | 'Fiqh Consensus';
    reference: string;
    arabicText?: string;
    transliteration?: string;
    translation: string;
    explanation: string;
  }[];
  asnafList: {
    id: string;
    nameArabic: string;
    nameEnglish: string;
    description: string;
    modernExamples: string;
  }[];
  ineligibleList: string[];
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    appTitle: 'Islamic Zakat Calculator',
    appSubtitle: 'Simple, step-by-step calculation guided by the Quran and Sunnah.',
    pillarTag: 'The 3rd Pillar of Islam (Surah At-Tawbah 9:103)',
    langToggleLabel: 'اردو',
    themeBrightLabel: 'Bright (Green)',
    themeDarkLabel: 'Dark (Burgundy)',
    teachingsBtn: 'Quran & Hadith Guide',
    asnafBtn: '8 Recipients (Asnaf)',
    resetBtn: 'Reset All',
    exampleSalaried: 'Salaried Example',
    exampleBusiness: 'Business Example',
    examplesLabel: 'Try Example:',

    quickSetupTitle: 'Step 1: Choose Currency & Weight Unit',
    currencyLabel: 'Currency',
    currencySearchPlaceholder: 'Search currency or code (e.g. PKR, USD)...',
    noCurrencyMatch: 'No matching currency found.',
    weightUnitLabel: 'Gold/Silver Unit',
    unitGrams: 'Grams',
    unitTolas: 'Tolas',
    unitOz: 'Ounces',
    advancedSettingsBtn: 'Year & Metal Prices',
    calendarLabel: 'Zakat Year (Hawl)',
    lunarLabel: 'Lunar (2.50%)',
    solarLabel: 'Solar (2.577%)',

    moreDetails: 'More Details',
    hideDetails: 'Hide Details',
    whatItMeansLabel: 'What this means:',
    islamicRulingLabel: 'Islamic Ruling:',
    exampleLabel: 'Example:',
    confirmBtn: 'Confirm',
    confirmedLabel: 'Confirmed',
    editBtn: 'Edit',
    compulsoryBadge: 'Leave blank if none · Confirm if filled',
    exemptOptionalBadge: 'Exempt · Optional',
    compulsoryPlaceholder: 'Enter amount (leave blank if none)',
    optionalPlaceholder: 'Optional (Exempt)',
    requiredError: 'You entered an amount here. Please click Confirm (or clear the box if not applicable).',
    sectionMissingError: 'Please confirm all filled sub-sections above before proceeding.',
    finalConfirmBtnPrefix: 'Final Confirm:',
    sectionConfirmedBanner: 'Section confirmed and included in your Nisab check.',
    confirmedCountLabel: 'confirmed',
    compulsoryHelper: 'Leave blank if not applicable. If you enter an amount, click Confirm.',
    exemptHelper: 'Exempt from Zakat — leave blank or enter for your own clarity.',
    zakatableZeroNote: 'Zakatable amount: 0.00 (100% Exempt)',

    nisabTitle: 'Nisab (Minimum Wealth Required for Zakat)',
    nisabSilverLabel: 'Silver Standard (595g / 52.5 Tolas)',
    nisabGoldLabel: 'Gold Standard (85g / 7.5 Tolas)',
    nisabSilverBtn: 'Silver Nisab (Recommended)',
    nisabGoldBtn: 'Gold Nisab',
    nisabQualifyingText: 'minimum threshold',
    metalPricesBtn: 'Edit Metal Rates',
    nisabEligibleMsg: 'Your net wealth meets or exceeds Nisab. Zakat is obligatory if held for one year.',
    nisabBelowMsg: 'Your net wealth is currently below Nisab. Zakat is not obligatory yet.',
    nisabWhyBtn: 'Silver vs Gold?',
    nisabScholarTitle: 'Why Scholars Compare Silver & Gold Nisab',
    nisabSilverExplain:
      'Silver Standard (595g / 52.5 Tolas): Most classical scholars recommend the Silver Nisab for cash and mixed wealth because it lowers the threshold and benefits more poor families (Anfa lil-Fuqara).',
    nisabGoldExplain:
      'Gold Standard (85g / 7.5 Tolas): Used if you only own gold, or followed by scholars who adjust for modern paper currency purchasing power.',
    nisabRefNote: 'Reference: Sahih al-Bukhari (1447) and Sunan Abi Dawud (1573).',
    adjustMetalTitle: 'Official Gold & Silver Rates (per gram)',
    marketRatesNote: 'Automatically synced to the official spot market rate. You may override if needed.',
    goldPricePerGramLabel: '24K Gold Price / gram',
    silverPricePerGramLabel: 'Pure Silver Price / gram',
    officialRateLabel: 'Official Market Rate:',
    refreshOfficialPriceBtn: 'Sync Official Price',
    refreshingPriceLabel: 'Updating...',
    useOfficialRateBtn: 'Reset to Official Rate',
    officialPriceUnavailableNote: 'Using standard fallback rates (you can adjust manually below).',

    cashTitle: '1. Cash & Bank Balances',
    cashSubtitle: 'Money in hand, bank accounts, foreign currency, and loans you expect back.',
    cashSubtotal: 'Section Total',
    cashFields: {
      cashInHand: {
        title: 'Cash in Hand & Home Safe',
        shortDesc: 'Physical currency notes at home, in your wallet, or safe.',
        whatIsIt: 'All physical banknotes and coins you currently keep at home, in your purse/wallet, or in a locker.',
        islamicRuling: 'Cash is 100% zakatable once your total net wealth reaches Nisab and one lunar year (Hawl) passes.',
        example: 'Emergency cash kept in a cupboard or envelope for household use.'
      },
      bankSavings: {
        title: 'Bank Accounts (Checking & Savings)',
        shortDesc: 'Total balance in all personal bank and savings accounts.',
        whatIsIt: 'Combined balances across checking, current, savings, and Islamic bank accounts on your Zakat date.',
        islamicRuling: 'Bank balances are treated exactly like cash in hand and are 100% zakatable. Any interest (Riba) received must be given away completely to charity without expecting Zakat credit.',
        example: 'Your salary account balance plus any savings account balance.'
      },
      moneyLentExpectedBack: {
        title: 'Money Lent to Others (Expected Back)',
        shortDesc: 'Loans you gave to family or friends that you expect them to repay.',
        whatIsIt: 'Personal loans or deposits you gave to reliable people who acknowledge the debt and intend to repay.',
        islamicRuling: 'Strong debts (likely to be repaid) are zakatable each year. Doubtful or bad debts (where repayment is uncertain) have no Zakat until you actually receive the money back.',
        example: 'You lent 50,000 to a brother who plans to return it next month.'
      },
      foreignCurrencyValue: {
        title: 'Foreign Currency & Saved Funds',
        shortDesc: 'Value of foreign currency or savings kept for Hajj, marriage, or emergencies.',
        whatIsIt: 'Convert any Dollars, Riyals, Pounds, or Euros you hold into your selected currency, plus savings kept for future goals.',
        islamicRuling: 'Money saved for future expenses (Hajj, wedding, buying a house later) is still zakatable if it stays in your possession on your annual Zakat date.',
        example: 'Saudi Riyals or USD kept at home converted into your local currency.'
      }
    },

    metalsTitle: '2. Gold & Silver Holdings',
    metalsSubtitle: 'Enter weight of gold or silver jewelry, coins, or bars, or leave blank if none.',
    metalsSubtotal: 'Zakatable Metals',
    fiqhJewelryBtn: 'Jewelry Rules',
    fiqhJewelryTitle: 'Islamic Rulings on Personal Gold & Silver Jewelry',
    fiqhHanafiText:
      'Hanafi School: All gold and silver (bars, coins, and personal jewelry worn regularly) is zakatable, based on Surah At-Tawbah (9:34) and Sunan Abi Dawud (1563).',
    fiqhJumhoorText:
      'Shafi\'i, Maliki & Hanbali Schools: Modest personal jewelry worn regularly for adornment is exempt, while stored bullion, coins, or investment gold is always zakatable.',
    jewelryRuleLabel: 'School of Thought for Jewelry:',
    hanafiRuleBtn: 'Hanafi (Include All Jewelry)',
    shafiiRuleBtn: 'Shafi\'i / Hanbali (Exempt Worn)',
    goldSubTitle: 'Gold Items (Nisab: 85g / 7.5 Tolas)',
    silverSubTitle: 'Silver Items (Nisab: 595g / 52.5 Tolas)',
    addGoldBtn: 'Add Another Gold Item',
    addSilverBtn: 'Add Another Silver Item',
    itemDescLabel: 'Item Description',
    weightLabel: 'Weight',
    purityLabel: 'Purity (Karat)',
    personalWearLabel: 'Jewelry Use',
    personalWearCheck: 'Personal Wear',
    pureGramsLabel: 'pure',
    totalGramsLabel: 'total',
    removeBtn: 'Remove',
    goldMoreDetails: {
      whatIsIt: 'Weigh all gold jewelry, bangles, necklaces, coins, and bars. Exclude non-gold gemstones/pearls/beads from the weight.',
      islamicRuling: 'Zakat on gold is calculated on its pure 24K gold content (22K is 91.7% pure, 21K is 87.5%, 18K is 75%). Under Hanafi fiqh, all gold jewelry is zakatable.'
    },
    silverMoreDetails: {
      whatIsIt: 'Include silver coins, bullion bars, silver utensils, and silver jewelry.',
      islamicRuling: 'Silver reaches Nisab at 595 grams (52.5 Tolas). Silver utensils or decorative items are zakatable according to all schools.'
    },
    goldPlaceholder: 'e.g. Gold Bangles / Coin',
    silverPlaceholder: 'e.g. Silver Coins / Jewelry',
    purityOptions: {
      '24k': '24K (99.9% Pure)',
      '22k': '22K (91.7% Jewelry)',
      '21k': '21K (87.5% Gulf)',
      '18k': '18K (75.0% Jewelry)'
    },

    propertyTitle: '3. Real Estate, Housing & Rental Income',
    propertySubtitle: 'Your living house is exempt. Enter only applicable amounts and click Confirm.',
    propertySubtotal: 'Zakatable Property',
    fiqhPropertyBtn: 'Housing Rules',
    fiqhPropertyTitle: 'Islamic Rulings on Houses, Rent & Land',
    fiqhPropertyPoints: [
      'Your Living Home is 100% Exempt: Regardless of its price, the home you live in has zero Zakat (Sahih al-Bukhari 1463).',
      'Rental Houses/Shops: You do NOT pay Zakat on the building value. You only pay Zakat on unspent rental income remaining in your bank/hand on your Zakat date.',
      'Property Bought to Resell: Plots or houses bought specifically to flip/sell for profit are trade goods and 100% zakatable at today\'s market value.'
    ],
    zakatDueOnThis: 'Estimated Zakat on this:',
    propertyFields: {
      primaryResidenceValue: {
        title: 'Primary Residence (Home You Live In)',
        shortDesc: 'Your personal family home. Completely exempt — you may leave this blank.',
        whatIsIt: 'The house or apartment where you and your family personally reside.',
        islamicRuling: '100% EXEMPT under Al-Hajat Al-Asliyyah (basic human necessities) in Sahih al-Bukhari 1463. Entering a number here is optional and adds zero to your Zakat.',
        example: 'Your family home, personal furniture, and personal car.'
      },
      rentalIncomeReceived: {
        title: 'Net Unspent Rental Income Received',
        shortDesc: 'Rental profit still sitting in cash or your bank on your Zakat date.',
        whatIsIt: 'Total rent collected from tenants AFTER subtracting property maintenance, repairs, taxes, and money you already spent on living expenses.',
        islamicRuling: 'In Islamic law, a rented house/shop itself is a fixed productive asset (0% Zakat on the building). Zakat (2.5%) applies ONLY to the net rental cash that remains unspent in your possession when your Zakat year completes.',
        example: 'You collected 200,000 in rent, spent 120,000 on expenses, and 80,000 is still in your bank — enter 80,000 (make sure not to double-count it in Cash/Bank above).'
      },
      propertyForResaleMarketValue: {
        title: 'Properties Bought for Resale / Flipping',
        shortDesc: 'Current market value of houses or apartments bought solely to sell for profit.',
        whatIsIt: 'Real estate purchased with the active commercial intention of reselling it (not for living in or renting out long-term).',
        islamicRuling: 'Treated as commercial trade inventory (Urud al-Tijarah). You pay Zakat on 100% of its fair market value today, not what you originally paid.',
        example: 'A flat bought by a builder or investor specifically to sell next year.'
      },
      vacantLandForSaleValue: {
        title: 'Vacant Plots Held for Sale / Investment',
        shortDesc: 'Open land bought to store wealth or sell when prices rise.',
        whatIsIt: 'Plots or agricultural/commercial land purchased with the intention to resell for profit or hold as an investment.',
        islamicRuling: 'If your intention at purchase was resale/investment, 100% of today\'s market value is zakatable every year.',
        example: 'An empty residential plot bought as an investment to sell later.'
      },
      vacantLandPersonalUseValue: {
        title: 'Land Held for Building Your Own Home',
        shortDesc: 'A plot kept solely to build your own family residence (Exempt & Optional).',
        whatIsIt: 'A plot you purchased with the sincere intention of constructing your own personal home (not for resale).',
        islamicRuling: '100% EXEMPT from Zakat because it is intended for personal residence rather than trade.',
        example: 'A plot where you plan to build your house for your family.'
      }
    },

    businessTitle: '4. Business Merchandise & Trade Assets',
    businessSubtitle: 'For shopkeepers, wholesalers, online sellers, factories, and business partners.',
    businessSubtotal: 'Business Total',
    fiqhBusinessBtn: 'Business Zakat Guide',
    fiqhBusinessTitle: 'Simple Rules for Business Zakat (Urud al-Tijarah)',
    fiqhBusinessPoints: [
      'Value Stock at Today\'s Wholesale/Sale Price: Count finished goods and raw materials at what they are worth today for bulk sale — not fixed equipment.',
      'Partnership Share: If you own 50% of a business, only enter your 50% share of each item below.',
      'Fixed Shop/Factory Assets are 100% Exempt: Your shop building, machinery, computers, shelves, and delivery vehicles have ZERO Zakat.'
    ],
    businessFields: {
      businessInventoryWholesale: {
        title: 'Finished Stock & Goods for Sale',
        shortDesc: 'All shop, warehouse, or e-commerce inventory ready to be sold to customers.',
        whatIsIt: 'Every product sitting in your shop, godown, or online store waiting to be sold. Value damaged or slow-moving items at their realistic clearance value.',
        islamicRuling: 'Based on Sunan Abi Dawud (1562), the Prophet ﷺ commanded paying Zakat on everything prepared for sale. Value inventory at current wholesale/market value on your Zakat date.',
        example: 'Clothing, groceries, electronics, or spare parts currently on your shelves.'
      },
      businessRawMaterials: {
        title: 'Raw Materials & Unfinished Goods',
        shortDesc: 'Materials and half-made products that will become goods for sale.',
        whatIsIt: 'Fabrics, ingredients, packaging, and work-in-progress items that go directly into the product you sell.',
        islamicRuling: 'Raw materials that become part of the final sold product are zakatable (e.g., cloth for a tailor, flour for a bakery). Consumables that do not enter the product (like fuel or electricity) are exempt.',
        example: 'Uncut fabric rolls in a garment workshop or parts in an assembly shop.'
      },
      businessGoodsInTransit: {
        title: 'Goods in Transit & Advances Paid to Suppliers',
        shortDesc: 'Stock already paid for and on the way, or cash advances paid to buy inventory.',
        whatIsIt: 'Merchandise you purchased that is currently being shipped to you, plus advance payments made to suppliers/factories for stock.',
        islamicRuling: 'Because you either legally own the goods in transit or hold a recoverable advance for trade stock, their value remains part of your zakatable trade capital.',
        example: 'You paid 100,000 to a wholesaler for goods arriving next week.'
      },
      businessReceivablesDue: {
        title: 'Customer Invoices & Credit Sales Due (Good Debts)',
        shortDesc: 'Money customers owe your business that you expect to collect.',
        whatIsIt: 'Unpaid bills/invoices from reliable clients for goods or services already delivered. Exclude hopeless/written-off bad debts.',
        islamicRuling: 'Expected business receivables are included in zakatable trade assets each year. Bad debts that you do not expect to recover have no Zakat until collected.',
        example: 'Credit invoices owed by regular retail buyers.'
      },
      businessCash: {
        title: 'Business Bank Account & Shop Cash Register',
        shortDesc: 'Working capital in your business bank accounts and daily cash drawer.',
        whatIsIt: 'Cash in the shop till/register, petty cash, and business checking/savings account balances (avoid double-counting if already entered in Section 1).',
        islamicRuling: 'All liquid business cash is 100% zakatable along with merchandise.',
        example: 'Your business current account balance plus cash in the shop safe.'
      },
      businessPendingPayouts: {
        title: 'Pending Online Payouts & Refundable Deposits',
        shortDesc: 'E-commerce payouts waiting for settlement and refundable shop/utility deposits.',
        whatIsIt: 'Funds held by payment processors (COD couriers, Daraz, Amazon, Stripe, Shopify) waiting to transfer, plus refundable security deposits you own (shop lease deposit).',
        islamicRuling: 'Money owed to your business by couriers/marketplaces and refundable security deposits remain your owned liquid wealth and are zakatable.',
        example: 'Cash-on-delivery payments pending from a courier company or a refundable shop deposit.'
      },
      businessFixedAssetsValue: {
        title: 'Shop, Machinery, Vehicles & Equipment',
        shortDesc: 'Tools used to run your business. Completely exempt — optional.',
        whatIsIt: 'Your shop/office property, factory machines, delivery vans, computers, cash registers, air conditioners, and display shelves.',
        islamicRuling: '100% EXEMPT under Al-Hajat Al-Asliyyah. Tools and fixed assets used to generate income are never subject to Zakat.',
        example: 'Delivery van, sewing machines, laptops, or your owned shop building.'
      }
    },

    investmentsTitle: '5. Shares, Crypto & Retirement Funds',
    investmentsSubtitle: 'Stocks, mutual funds, digital currency, and withdrawable pension/provident funds.',
    investmentsSubtotal: 'Investments Total',
    fiqhInvestmentsBtn: 'Investment Rules',
    fiqhInvestmentsTitle: 'How to Calculate Zakat on Stocks, Crypto & Pensions',
    fiqhInvestmentsPoints: [
      'Active Short-Term Trading: Stocks or crypto bought to sell quickly for profit are 100% zakatable on market value.',
      'Long-Term Dividend Shares (30% Rule): Under AAOIFI Standard 35, if held long-term for dividends, ~30% of market value represents the company\'s zakatable cash and inventory.',
      'Retirement / Provident Funds: Only include funds you can legally withdraw right now (after tax/penalty). Locked funds due at retirement are zakatable once received.'
    ],
    zakatable30Note: 'Zakatable 30% portion:',
    investmentFields: {
      sharesShortTermTrading: {
        title: 'Short-Term Trading Shares & Funds (100%)',
        shortDesc: 'Stocks, ETFs, or mutual funds bought for active buying and selling.',
        whatIsIt: 'Shares or investment funds you hold to trade and sell when prices rise.',
        islamicRuling: 'Treated like trade merchandise (Urud al-Tijarah). 100% of current market value is zakatable.',
        example: 'Stock trading portfolio held for capital gains.'
      },
      sharesLongTermPassive: {
        title: 'Long-Term Dividend Shares (30% Rule)',
        shortDesc: 'Enter full value of long-term shares; calculator automatically takes 30%.',
        whatIsIt: 'Company shares held long-term primarily for annual dividends rather than trading.',
        islamicRuling: 'You do not pay Zakat on the company\'s factories/buildings — only on its liquid cash & inventory. Scholars (AAOIFI) approximate this at 30% of share market value.',
        example: '100,000 in long-term shares counts as 30,000 zakatable wealth.'
      },
      cryptoValue: {
        title: 'Cryptocurrency & Digital Assets',
        shortDesc: 'Current value of Bitcoin, Ethereum, stablecoins, or other tokens.',
        whatIsIt: 'Total market value of all cryptocurrencies and digital wallets on your Zakat date.',
        islamicRuling: 'Digital currencies held as store of value or for trading are 100% zakatable at fair market value.',
        example: 'Stablecoins (USDT/USDC) or Bitcoin held in an exchange or wallet.'
      },
      accessibleRetirementFunds: {
        title: 'Withdrawable Retirement / Provident Funds',
        shortDesc: 'Net amount you can withdraw today after penalties and taxes.',
        whatIsIt: 'Voluntary pension, 401(k), or provident fund balance that you currently have the right to withdraw.',
        islamicRuling: 'Only accessible funds (net of early withdrawal penalties/taxes) are zakatable now. Strictly locked employer funds are paid when received.',
        example: 'Net cashable value of a voluntary retirement account.'
      }
    },

    liabilitiesTitle: '6. Immediate Bills & Short-Term Debts (Deductions)',
    liabilitiesSubtitle: 'Debts due right now or within this year that reduce your zakatable wealth.',
    liabilitiesSubtotal: 'Total Deducted',
    fiqhLiabilitiesBtn: 'Debt Deduction Rules',
    fiqhLiabilitiesTitle: 'Which Debts Can Be Deducted From Zakat?',
    fiqhLiabilitiesPoints: [
      'Deductible Now: Overdue household utility bills, current credit card balance, supplier bills due, and this year\'s loan installments.',
      'Do NOT Deduct Full Long-Term Mortgage: Under AAOIFI & OIC Fiqh Academy rules, you cannot subtract a 20-year house loan principal against your cash — only deduct the current month/year installment due.'
    ],
    liabilityFields: {
      billsAndUtilitiesDue: {
        title: 'Immediate Bills & Overdue Household Expenses',
        shortDesc: 'Electricity, gas, water, rent, or medical bills currently due.',
        whatIsIt: 'Essential living bills that have already been billed and are awaiting immediate payment.',
        islamicRuling: 'Immediate obligatory expenses due at your Zakat date reduce your net zakatable wealth.',
        example: 'Unpaid monthly utility bills or house rent due this week.'
      },
      creditCardsDueNow: {
        title: 'Credit Card Balances Due Now',
        shortDesc: 'Current statement balance owed on credit cards.',
        whatIsIt: 'Purchases already made on your credit card that must be paid on the upcoming statement.',
        islamicRuling: 'Immediate short-term debt owed to the bank is deductible before calculating Zakat.',
        example: 'Your current credit card bill waiting to be cleared.'
      },
      shortTermDebtInstallmentsDue: {
        title: 'Loan Installments Due (This Year / Month)',
        shortDesc: 'Short-term personal loans or current installment due (NOT full 20-year mortgage).',
        whatIsIt: 'Money you owe to family/friends or this year\'s/month\'s installment on a car or home financing.',
        islamicRuling: 'Contemporary jurists permit deducting short-term debts and current installments due, not future multi-year loan principals.',
        example: 'A personal loan due back this year or this month\'s installment.'
      },
      businessPayablesDue: {
        title: 'Business Supplier Bills & Unpaid Staff Wages',
        shortDesc: 'Invoices owed to vendors and salaries/shop rent due immediately.',
        whatIsIt: 'Money your business owes to wholesalers for stock received, plus unpaid employee wages or shop rent.',
        islamicRuling: 'Legitimate trade debts owed to suppliers directly reduce your net business zakatable assets.',
        example: 'Unpaid wholesaler invoice for stock already counted in Section 4.'
      }
    },

    summaryHeader: 'Your Zakat Summary',
    totalZakatPayable: 'Total Zakat Payable',
    summaryEligibleText: 'Wealth meets Nisab. Zakat is due upon completing 1 lunar year.',
    summaryBelowText: 'Below Nisab threshold. No Zakat obligatory yet.',
    grossAssetsLabel: 'Gross Zakatable Assets',
    lessLiabilitiesLabel: 'Less: Immediate Debts',
    netWealthLabel: 'Net Zakatable Wealth',
    nisabBenchmarkLabel: 'Nisab Benchmark',
    nisabMeterLabel: 'Nisab Progress',
    itemsConfirmedLabel: 'Entered Items Confirmed',
    confirmedOnlyNotice: 'Entered values are added only after clicking Confirm. Empty boxes need no confirmation.',
    printIncompleteError: 'You filled one or more sub-categories without confirming them. Please confirm or clear them before printing your Zakat Chalan.',
    jumpToMissingBtn: 'Go to unconfirmed entry',
    allocateAsnafBtn: 'Plan Distribution (8 Asnaf)',
    printSummaryBtn: 'Print / Download Zakat Chalan',
    assetsBreakdownTitle: 'Category Breakdown',
    breakdownCash: 'Cash & Bank',
    breakdownGold: 'Gold',
    breakdownSilver: 'Silver',
    breakdownProperty: 'Real Estate & Rent',
    breakdownBusiness: 'Business Assets',
    breakdownInvestments: 'Investments & Crypto',
    summaryVerseText: '"Take from their wealth a charity by which you purify them and cause them increase..."',
    summaryVerseRef: 'Surah At-Tawbah (9:103)',

    teachingsModalTitle: 'Authentic Quran & Hadith Evidences',
    teachingsModalSubtitle: 'Direct evidences from the Holy Quran, Sahih Hadith, and scholarly consensus.',
    filterAll: 'All',
    filterQuran: 'Quran',
    filterHadith: 'Hadith',
    filterFiqh: 'Fiqh Rulings',
    filterIneligible: 'Who Cannot Receive',
    ineligibleTitle: 'Who Cannot Receive Zakat',
    ineligibleDesc: 'Islamic law sets clear rules on who may not receive Zakat so existing family obligations are respected.',
    translationLabel: 'Translation:',
    applicationLabel: 'How It Applies:',
    closeBtn: 'Close',

    asnafModalTitle: '8 Quranic Categories of Recipients (Asnaf)',
    asnafModalSubtitle: 'Specified by Allah in Surah At-Tawbah (9:60). Plan how to distribute your Zakat.',
    totalCalculatedZakat: 'Total Zakat Due:',
    allocatedLabel: 'Allocated:',
    remainingLabel: 'Remaining:',
    splitEquallyBtn: 'Split Equally (1/8 each)',
    examplesPrefix: 'Examples:',
    allocateLabel: 'Allocate:',
    asnafFooterNote: '* You may give your Zakat to one category or multiple categories based on urgent need.',
    donePlanningBtn: 'Done',

    receiptHeaderTitle: 'Official Zakat Chalan',
    receiptTitle: 'Official Zakat Assessment Chalan',
    receiptSubtitle: 'Detailed Islamic Wealth & Zakat Statement guided by Quran & Sunnah',
    printSavePdfBtn: 'Print',
    downloadChalanBtn: 'Download PDF',
    downloadImageBtn: 'Save Image',
    exportingLabel: 'Preparing...',
    assessmentDateLabel: 'Date',
    chalanRefLabel: 'Chalan No.',
    nisabBasisLabel: 'Nisab Standard',
    calendarBasisLabel: 'Year (Hawl)',
    schoolRuleLabel: 'Jewelry Fiqh',
    fardhPayableLabel: 'Total Zakat Payable (Fardh)',
    rateAppliedLabel: 'Applied on Net Zakatable Wealth',
    calculationFormulaLabel: 'Calculation',
    assetLiabilityTableTitle: 'Detailed Itemized Breakdown',
    categoryCol: 'Item / Sub-section',
    valueCol: 'Amount',
    exemptStatusLabel: 'EXEMPT (0% Zakat)',
    zakatableStatusLabel: 'Zakatable',
    receiptExemptionNote: 'Primary residence, personal-home land, and fixed business tools/machinery are 100% exempt under Al-Hajat Al-Asliyyah (Sahih al-Bukhari 1463).',

    faqTitle: 'Common Questions About Zakat',
    faqSourceLabel: 'Reference:',
    faqs: [
      {
        question: 'Why is my living house exempt from Zakat?',
        answer: 'Items of basic personal necessity (Al-Hajat Al-Asliyyah) — such as your family home, personal car, clothing, and household furniture — are 100% exempt regardless of their value.',
        source: 'Sahih al-Bukhari (1463), Sahih Muslim (982)'
      },
      {
        question: 'How do I pay Zakat on a rented house or shop?',
        answer: 'The building itself has 0% Zakat. You only pay 2.5% on the net rental income that remains unspent in your cash or bank account on your Zakat date.',
        source: 'Islamic Fiqh Academy Resolution No. 2'
      },
      {
        question: 'How does the calculator handle Tolas vs Grams?',
        answer: '1 Tola equals 11.6638 grams. Gold Nisab is 85 grams (7.5 Tolas) and Silver Nisab is 595 grams (52.5 Tolas). You can switch units anytime.',
        source: 'Classical Juridical Consensus'
      },
      {
        question: 'Can I give Zakat to my parents, children, or spouse?',
        answer: 'No. You cannot give Zakat to parents, grandparents, children, grandchildren, or your spouse because supporting them is already your duty. You may give Zakat to needy brothers, sisters, aunts, uncles, and cousins.',
        source: 'Jami` at-Tirmidhi (658), Sahih al-Bukhari (1466)'
      }
    ],

    footerVerse: '"And establish prayer and give Zakat" (Surah Al-Baqarah 2:43)',
    footerDisclaimer: 'Islamic Zakat Calculator · Guided by Quran, Sahih Hadith & Classical Fiqh Consensus',
    footerVerified: 'Shariah Fiqh Standards',

    references: [
      {
        id: 'obligation-quran-1',
        topic: 'Obligation of Zakat as the 3rd Pillar',
        sourceType: 'Quran',
        reference: 'Surah Al-Baqarah (2:43)',
        arabicText: 'وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ',
        transliteration: 'Wa aqeemus-salata wa aatuz-zakata warka\'oo ma\'ar-raki\'een',
        translation: 'And establish prayer and give zakat and bow with those who bow.',
        explanation: 'Zakat is paired with Salah throughout the Quran as an essential duty purifying both soul and wealth.'
      },
      {
        id: 'purification-quran-2',
        topic: 'Purification & Blessing of Wealth',
        sourceType: 'Quran',
        reference: 'Surah At-Tawbah (9:103)',
        arabicText: 'خُذْ مِنْ أَمُوالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا',
        transliteration: 'Khudh min amwalihim sadaqatan tutahhiruhum wa tuzakkeehim biha',
        translation: 'Take from their wealth a charity by which you purify them and cause them increase.',
        explanation: 'Paying Zakat purifies remaining wealth and invites Barakah (blessing) and protection.'
      },
      {
        id: 'rate-2-5',
        topic: 'The 2.5% (One-Fortieth) Standard Rate',
        sourceType: 'Hadith',
        reference: 'Sunan Abi Dawud (1573) & Sahih al-Bukhari (1454)',
        arabicText: 'فِي الرِّقَةِ رُبْعُ الْعُشْرِ',
        transliteration: 'Fir-riqati rub\'ul-\'ushr',
        translation: 'In silver currency, one-fortieth (2.5%) is due.',
        explanation: 'Annual Zakat on cash, gold, silver, and business inventory is fixed at 2.5% per lunar year.'
      },
      {
        id: 'personal-residence-exempt',
        topic: 'Exemption of Personal Home & Necessities',
        sourceType: 'Hadith',
        reference: 'Sahih al-Bukhari (1463) & Sahih Muslim (982)',
        arabicText: 'لَيْسَ عَلَى الْمُسْلِمِ فِي عَبْدِهِ وَلَا فَرَسِهِ صَدَقَةٌ',
        transliteration: 'Laysa \'alal-Muslimi fee \'abdihi wa la farasihi sadaqah',
        translation: 'A Muslim is not liable to pay Zakat on his servant or his horse.',
        explanation: 'Your living home, personal car, household items, and business tools are 100% exempt from Zakat.'
      },
      {
        id: 'rental-property-rule',
        topic: 'Rental Properties vs Resale Properties',
        sourceType: 'Fiqh Consensus',
        reference: 'Islamic Fiqh Academy (OIC)',
        translation: 'Rental buildings are exempt; Zakat is due only on unspent net rental income.',
        explanation: 'Only unspent rental profit remaining on your Zakat date is zakatable, unless the property was bought to flip/resell.'
      },
      {
        id: 'business-inventory-rule',
        topic: 'Business Merchandise (Urud al-Tijarah)',
        sourceType: 'Hadith',
        reference: 'Sunan Abi Dawud (1562)',
        arabicText: 'أَمَرَنَا رَسُولُ اللَّهِ ﷺ أَنْ نُخْرِجَ الصَّدَقَةَ مِنَ الَّذِي نُعِدُّ لِلْبَيْعِ',
        transliteration: 'Amarana Rasulullahi ﷺ an nukhrija as-sadaqata minal-ladhee nu\'iddu lil-bay\'',
        translation: 'The Messenger of Allah ﷺ commanded us to pay Zakat on what we prepare for sale.',
        explanation: 'Shop stock and trade goods are valued at today\'s wholesale price; fixed machinery and shop fixtures are exempt.'
      }
    ],
    asnafList: [
      { id: 'al-fuqara', nameArabic: 'الْفُقَرَاء', nameEnglish: 'Al-Fuqara (The Destitute)', description: 'Those without basic livelihood, shelter, or daily food.', modernExamples: 'Homeless families, orphans without support, starving households.' },
      { id: 'al-masakin', nameArabic: 'الْمَسَاكِين', nameEnglish: 'Al-Masakin (The Needy)', description: 'Working poor whose income falls short of essential living needs.', modernExamples: 'Low-income workers struggling with food, rent, or medical bills.' },
      { id: 'al-amilina-alayha', nameArabic: 'الْعَامِلِينَ عَلَيْهَا', nameEnglish: 'Al-Amilina Alayha (Collectors)', description: 'Trusted administrators appointed to collect and distribute Zakat.', modernExamples: 'Verified Zakat foundation staff administering relief.' },
      { id: 'al-muallafatu-qulubuhum', nameArabic: 'الْمُؤَلَّفَةِ قُلُوبُهُمْ', nameEnglish: 'Al-Muallafatu Qulubuhum (New Muslims)', description: 'New converts needing support and community stability.', modernExamples: 'Converts facing financial hardship after accepting Islam.' },
      { id: 'fir-riqab', nameArabic: 'فِي الرِّقَاب', nameEnglish: 'Fir-Riqab (Freeing Bondage)', description: 'Freeing captives and victims of forced bonded labor.', modernExamples: 'Liberating debt-bonded laborers or trafficking victims.' },
      { id: 'al-gharimin', nameArabic: 'الْغَارِمِين', nameEnglish: 'Al-Gharimin (Burdened Debtors)', description: 'People overwhelmed by halal debts they cannot repay.', modernExamples: 'Families facing crippling hospital or emergency debts.' },
      { id: 'fi-sabilillah', nameArabic: 'فِي سَبِيلِ اللَّهِ', nameEnglish: 'Fi Sabilillah (Cause of Allah)', description: 'Serving authentic Islamic education, charity, and community welfare.', modernExamples: 'Deserving students of Islamic knowledge, community relief.' },
      { id: 'ibn-as-sabil', nameArabic: 'ابْنِ السَّبِيل', nameEnglish: 'Ibn As-Sabil (Stranded Traveler)', description: 'Travelers stranded far from home without access to money.', modernExamples: 'Displaced refugees or stranded travelers needing emergency aid.' }
    ],
    ineligibleList: [
      'Parents & Grandparents (Direct Ascendants) — supporting them is already your obligation.',
      'Children & Grandchildren (Direct Descendants).',
      'Your Spouse — a husband cannot give Zakat to his wife.',
      'Wealthy Individuals — anyone whose own wealth already meets Nisab.',
      'Descendants of the Prophet ﷺ (Banu Hashim — Sahih Muslim 1072).'
    ]
  },

  ur: {
    appTitle: 'اسلامی زکوٰۃ کیلکولیٹر',
    appSubtitle: 'قرآن و سنت کی روشنی میں زکوٰۃ کا آسان اور مکمل حساب۔',
    pillarTag: 'اسلام کا تیسرا رکن (سورۃ التوبہ 9:103)',
    langToggleLabel: 'English',
    themeBrightLabel: 'روشن (سبز)',
    themeDarkLabel: 'تاریک (برگنڈی)',
    teachingsBtn: 'قرآن و حدیث کے دلائل',
    asnafBtn: 'زکوٰۃ کے 8 مصارف',
    resetBtn: 'سب صاف کریں',
    exampleSalaried: 'ملازمت پیشہ مثال',
    exampleBusiness: 'کاروباری مثال',
    examplesLabel: 'مثال دیکھیں:',

    quickSetupTitle: 'مرحلہ 1: کرنسی اور وزن کا پیمانہ منتخب کریں',
    currencyLabel: 'کرنسی',
    currencySearchPlaceholder: 'کرنسی کا نام یا کوڈ تلاش کریں (مثلاً PKR, USD)...',
    noCurrencyMatch: 'کوئی ملتی جلتی کرنسی نہیں ملی۔',
    weightUnitLabel: 'سونے/چاندی کا پیمانہ',
    unitGrams: 'گرام',
    unitTolas: 'تولہ',
    unitOz: 'اونس',
    advancedSettingsBtn: 'سال اور دھات کے نرخ',
    calendarLabel: 'زکوٰۃ کا سال (حول)',
    lunarLabel: 'قمری (2.50%)',
    solarLabel: 'شمسی (2.577%)',

    moreDetails: 'مزید تفصیل',
    hideDetails: 'تفصیل بند کریں',
    whatItMeansLabel: 'اس کا مطلب:',
    islamicRulingLabel: 'شرعی حکم:',
    exampleLabel: 'مثال:',
    confirmBtn: 'تصدیق کریں',
    confirmedLabel: 'تصدیق شدہ',
    editBtn: 'تبدیل کریں',
    compulsoryBadge: 'نہ ہو تو خالی چھوڑ دیں · رقم لکھیں تو تصدیق کریں',
    exemptOptionalBadge: 'معاف · اختیاری',
    compulsoryPlaceholder: 'رقم درج کریں (نہ ہو تو خالی چھوڑ دیں)',
    optionalPlaceholder: 'اختیاری (زکوٰۃ سے معاف)',
    requiredError: 'آپ نے یہاں رقم درج کی ہے، براہ کرم تصدیق کریں یا خانہ خالی کر دیں۔',
    sectionMissingError: 'آگے بڑھنے سے پہلے براہ کرم درج کی گئی تمام مدات کی تصدیق کریں۔',
    finalConfirmBtnPrefix: 'حتمی تصدیق:',
    sectionConfirmedBanner: 'اس حصے کی تصدیق ہو گئی ہے اور آپ کے نصاب میں شامل کر لیا گیا ہے۔',
    confirmedCountLabel: 'تصدیق شدہ',
    compulsoryHelper: 'اگر نہیں ہے تو خالی چھوڑ دیں۔ رقم درج کریں تو تصدیق لازمی ہے۔',
    exemptHelper: 'زکوٰۃ سے معاف — آپ چاہیں تو خالی چھوڑ دیں یا اپنی آسانی کے لیے لکھیں۔',
    zakatableZeroNote: 'قابلِ زکوٰۃ رقم: 0.00 (100% معاف)',

    nisabTitle: 'نصاب (زکوٰۃ فرض ہونے کی کم از کم حد)',
    nisabSilverLabel: 'چاندی کا معیار (595g / 52.5 تولہ)',
    nisabGoldLabel: 'سونے کا معیار (85g / 7.5 تولہ)',
    nisabSilverBtn: 'چاندی کا نصاب (بہتر معیار)',
    nisabGoldBtn: 'سونے کا نصاب',
    nisabQualifyingText: 'کم از کم نصاب',
    metalPricesBtn: 'سونے چاندی کے نرخ بدلیں',
    nisabEligibleMsg: 'آپ کی خالص دولت نصاب کے برابر یا زیادہ ہے۔ سال پورا ہونے پر زکوٰۃ فرض ہے۔',
    nisabBelowMsg: 'آپ کی خالص دولت فی الحال نصاب سے کم ہے۔ ابھی زکوٰۃ فرض نہیں ہے۔',
    nisabWhyBtn: 'چاندی بمقابلہ سونا؟',
    nisabScholarTitle: 'چاندی اور سونے کے نصاب میں فرق',
    nisabSilverExplain:
      'چاندی کا نصاب (595g / 52.5 تولہ): جمہور فقہاء نقدی اور ملے جلے مال کے لیے چاندی کا نصاب تجویز کرتے ہیں کیونکہ اس سے غریبوں کو زیادہ فائدہ پہنچتا ہے (انفع للفقراء)۔',
    nisabGoldExplain:
      'سونے کا نصاب (85g / 7.5 تولہ): اگر صرف سونا ہو یا بعض معاصر علماء کے مطابق کرنسی کی قوتِ خرید کو مدنظر رکھتے ہوئے اختیار کیا جاتا ہے۔',
    nisabRefNote: 'حوالہ: صحیح البخاری (1447) اور سنن ابی داؤد (1573)۔',
    adjustMetalTitle: 'سونے اور چاندی کے سرکاری نرخ (فی گرام)',
    marketRatesNote: 'موجودہ سرکاری مارکیٹ نرخ خودکار طور پر لاگو ہیں۔ ضرورت ہو تو آپ خود بھی بدل سکتے ہیں۔',
    goldPricePerGramLabel: '24K خالص سونے کی قیمت / گرام',
    silverPricePerGramLabel: 'خالص چاندی کی قیمت / گرام',
    officialRateLabel: 'موجودہ سرکاری نرخ:',
    refreshOfficialPriceBtn: 'تازہ سرکاری نرخ لائیں',
    refreshingPriceLabel: 'تازہ ہو رہا ہے...',
    useOfficialRateBtn: 'سرکاری نرخ بحال کریں',
    officialPriceUnavailableNote: 'معیاری متبادل نرخ استعمال ہو رہے ہیں (آپ نیچے خود بھی تبدیل کر سکتے ہیں)۔',

    cashTitle: '1. نقد رقم اور بینک بیلنس',
    cashSubtitle: 'گھر میں موجود نقدی، بینک اکاؤنٹس، غیر ملکی کرنسی اور وہ قرض جو واپس ملنے کی امید ہو۔',
    cashSubtotal: 'اس حصے کا مجموعہ',
    cashFields: {
      cashInHand: {
        title: 'ہاتھ میں اور گھر میں موجود نقد رقم',
        shortDesc: 'گھر کی الماری، بٹوے یا لاکر میں موجود نقد روپے۔',
        whatIsIt: 'تمام کرنسی نوٹ اور سکے جو اس وقت آپ کے گھر، جیب، پرس یا سیف میں موجود ہیں۔',
        islamicRuling: 'نقد رقم پر نصاب پورا ہونے اور ایک قمری سال گزرنے پر 100% زکوٰۃ فرض ہوتی ہے۔',
        example: 'گھر کے اخراجات یا ہنگامی ضرورت کے لیے گھر میں رکھی ہوئی نقد رقم۔'
      },
      bankSavings: {
        title: 'بینک اکاؤنٹس (کرنٹ اور سیونگ)',
        shortDesc: 'تمام بینک اکاؤنٹس میں موجود کل رقم۔',
        whatIsIt: 'زکوٰۃ کی تاریخ پر آپ کے تمام کرنٹ، سیونگ اور اسلامی بینک اکاؤنٹس میں موجود کل بیلنس۔',
        islamicRuling: 'بینک بیلنس پر نقد رقم کی طرح زکوٰۃ واجب ہے۔ اگر کسی اکاؤنٹ میں سودی منافع آیا ہو تو وہ ثواب کی نیت کے بغیر غریبوں کو دینا واجب ہے، اسے زکوٰۃ میں شمار نہیں کیا جائے گا۔',
        example: 'تنخواہ والا اکاؤنٹ اور بچت اکاؤنٹ کا کل بیلنس۔'
      },
      moneyLentExpectedBack: {
        title: 'دوسروں کو دیا ہوا قرض (واپسی کی امید ہو)',
        shortDesc: 'رشتہ داروں یا دوستوں کو دیا ہوا قرض جو واپس ملنے کی امید ہے۔',
        whatIsIt: 'ایسا قرض جو آپ نے کسی معتبر شخص کو دیا ہو اور وہ واپس کرنے کا ارادہ رکھتا ہو۔',
        islamicRuling: 'جو قرض واپس ملنے کی امید ہو اس پر ہر سال زکوٰۃ واجب ہے۔ اگر قرض ڈوبنے کا خدشہ ہو تو وصول ہونے تک زکوٰۃ نہیں۔',
        example: 'آپ نے کسی عزیز کو 50,000 قرض دیا جو اگلے ماہ واپس ملنے والا ہے۔'
      },
      foreignCurrencyValue: {
        title: 'غیر ملکی کرنسی اور جمع شدہ بچت',
        shortDesc: 'ڈالر، ریال، پاؤنڈ یا حج/شادی کے لیے رکھی ہوئی بچت۔',
        whatIsIt: 'آپ کے پاس موجود غیر ملکی کرنسی کی مقامی قیمت، اور مستقبل کے کسی مقصد کے لیے جمع کردہ رقم۔',
        islamicRuling: 'حج، شادی یا گھر خریدنے کے لیے جمع کی گئی رقم اگر زکوٰۃ کی تاریخ تک آپ کے پاس موجود ہو تو اس پر بھی زکوٰۃ فرض ہے۔',
        example: 'گھر میں رکھے سعودی ریال یا ڈالر جن کی قیمت مقامی کرنسی میں نکالی جائے۔'
      }
    },

    metalsTitle: '2. سونا اور چاندی',
    metalsSubtitle: 'سونے یا چاندی کے زیورات، سکے یا بسکٹ کا وزن درج کریں۔ اگر نہ ہو تو 0 لکھیں۔',
    metalsSubtotal: 'قابلِ زکوٰۃ دھاتیں',
    fiqhJewelryBtn: 'زیورات کے مسائل',
    fiqhJewelryTitle: 'استعمال کے زیورات پر شرعی احکام',
    fiqhHanafiText:
      'فقہ حنفی: ہر قسم کا سونا اور چاندی خواہ بسکٹ ہوں یا روزمرہ استعمال کے زیورات، سب پر زکوٰۃ واجب ہے (سورۃ التوبہ 9:34، سنن ابی داؤد 1563)۔',
    fiqhJumhoorText:
      'فقہ شافعی، مالکی و حنبلی: روزمرہ پہننے کے معمولی ذاتی زیورات پر زکوٰۃ معاف ہے، جبکہ ذخیرہ شدہ سونا اور سکے ہمیشہ قابلِ زکوٰۃ ہیں۔',
    jewelryRuleLabel: 'زیورات کے لیے فقہی مسلک:',
    hanafiRuleBtn: 'حنفی (تمام زیورات شامل)',
    shafiiRuleBtn: 'شافعی / حنبلی (ذاتی استعمال معاف)',
    goldSubTitle: 'سونا (نصاب: 85g / 7.5 تولہ)',
    silverSubTitle: 'چاندی (نصاب: 595g / 52.5 تولہ)',
    addGoldBtn: 'مزید سونا شامل کریں',
    addSilverBtn: 'مزید چاندی شامل کریں',
    itemDescLabel: 'تفصیل / نام',
    weightLabel: 'وزن',
    purityLabel: 'خالص پن (قیراط)',
    personalWearLabel: 'زیور کی نوعیت',
    personalWearCheck: 'ذاتی استعمال',
    pureGramsLabel: 'خالص',
    totalGramsLabel: 'کل',
    removeBtn: 'حذف کریں',
    goldMoreDetails: {
      whatIsIt: 'اپنے تمام سونے کے زیورات، چوڑیاں، ہار، سکے اور بسکٹ وزن کریں۔ نگینے اور موتی وزن میں شامل نہ کریں۔',
      islamicRuling: 'زکوٰۃ خالص 24K سونے کی مقدار پر لگتی ہے (22K تقریباً 91.7%، 21K تقریباً 87.5% اور 18K تقریباً 75% خالص ہوتا ہے)۔ فقہ حنفی میں تمام زیورات پر زکوٰۃ واجب ہے۔'
    },
    silverMoreDetails: {
      whatIsIt: 'چاندی کے سکے، بسکٹ، برتن اور چاندی کے زیورات شامل کریں۔',
      islamicRuling: 'چاندی کا نصاب 595 گرام (52.5 تولہ) ہے۔ چاندی کے برتنوں اور سجاوٹی اشیاء پر تمام فقہاء کے نزدیک زکوٰۃ واجب ہے۔'
    },
    goldPlaceholder: 'مثلاً 22K سونے کی چوڑیاں',
    silverPlaceholder: 'مثلاً چاندی کے سکے / زیور',
    purityOptions: {
      '24k': '24K (99.9% خالص)',
      '22k': '22K (91.7% زیور)',
      '21k': '21K (87.5% عربی)',
      '18k': '18K (75.0% زیور)'
    },

    propertyTitle: '3. جائیداد، رہائشی گھر اور کرایہ کی آمدنی',
    propertySubtitle: 'جس گھر میں آپ رہتے ہیں وہ زکوٰۃ سے معاف (اختیاری) ہے۔ باقی تمام خانوں میں رقم یا 0 لکھنا لازمی ہے۔',
    propertySubtotal: 'قابلِ زکوٰۃ جائیداد',
    fiqhPropertyBtn: 'جائیداد کے مسائل',
    fiqhPropertyTitle: 'گھر، کرایہ اور پلاٹ سے متعلق شرعی احکام',
    fiqhPropertyPoints: [
      'رہائشی گھر 100% معاف ہے: آپ جس گھر میں رہتے ہیں اس کی قیمت جتنی بھی ہو، اس پر کوئی زکوٰۃ نہیں (صحیح البخاری 1463)۔',
      'کرایہ پر دیے ہوئے گھر/دکان: عمارت کی قیمت پر زکوٰۃ نہیں۔ صرف اس بچے ہوئے کرایہ پر زکوٰۃ ہے جو سال پورا ہونے پر آپ کے پاس نقد یا بینک میں موجود ہو۔',
      'بیچنے کے لیے خریدی گئی جائیداد: جو پلاٹ یا گھر نفع کما کر بیچنے کی نیت سے خریدا گیا ہو، اس کی موجودہ بازاری قیمت پر 100% زکوٰۃ واجب ہے۔'
    ],
    zakatDueOnThis: 'اس پر اندازاً زکوٰۃ:',
    propertyFields: {
      primaryResidenceValue: {
        title: 'ذاتی رہائشی گھر (جس میں آپ رہتے ہیں)',
        shortDesc: 'آپ کا اپنا رہائشی گھر۔ زکوٰۃ سے مکمل معاف — اسے خالی چھوڑ سکتے ہیں۔',
        whatIsIt: 'وہ مکان یا فلیٹ جس میں آپ اور آپ کا خاندان خود رہائش پذیر ہے۔',
        islamicRuling: 'بنیادی انسانی ضروریات (حوائجِ اصلیہ) کے تحت 100% معاف ہے۔ صحیح البخاری (1463) کے مطابق رہائشی مکان، ذاتی سواری اور گھریلو سامان پر کوئی زکوٰۃ نہیں۔',
        example: 'آپ کا ذاتی گھر اور ذاتی استعمال کی گاڑی۔'
      },
      rentalIncomeReceived: {
        title: 'کرایہ سے حاصل شدہ خالص بچت',
        shortDesc: 'کرایہ کی وہ آمدنی جو اخراجات کے بعد زکوٰۃ کی تاریخ کو آپ کے پاس باقی بچے۔',
        whatIsIt: 'کرایہ داروں سے ملنے والا کل کرایہ، جس میں سے مرمت، ٹیکس اور گھر کے خرچ ہو چکے پیسے نکالنے کے بعد جو نقد رقم آپ کے ہاتھ یا بینک میں بچی ہوئی ہو۔',
        islamicRuling: 'کرایہ پر دی گئی عمارت یا دکان کی اصل قیمت پر 0% زکوٰۃ ہے۔ البتہ کرایہ کی جو خالص رقم سال کے آخر میں آپ کے پاس بچ جائے، وہ آپ کے نقد مال میں شامل ہو کر 2.5% زکوٰۃ کی مستحق ہوتی ہے۔',
        example: 'اگر سال میں 200,000 کرایہ ملا، 120,000 خرچ ہو گیا اور 80,000 بینک میں باقی ہے تو 80,000 لکھیں (اوپر بینک بیلنس میں دوبارہ شامل نہ کریں)۔'
      },
      propertyForResaleMarketValue: {
        title: 'فروخت / تجارت کے لیے خریدا گیا گھر یا فلیٹ',
        shortDesc: 'ایسی جائیداد جو صرف منافع پر بیچنے کی نیت سے خریدی گئی ہو۔',
        whatIsIt: 'کوئی مکان، دکان یا اپارٹمنٹ جو آپ نے رہنے یا کرایہ کے بجائے آگے بیچ کر منافع کمانے کے لیے خریدا ہو۔',
        islamicRuling: 'یہ مالِ تجارت (عروضِ تجارت) شمار ہوتا ہے۔ خریدی ہوئی قیمت کے بجائے آج کی موجودہ بازاری قیمت پر 100% زکوٰۃ واجب ہے۔',
        example: 'بلڈر یا پراپرٹی ڈیلر کا فروخت کے لیے تیار کیا ہوا فلیٹ۔'
      },
      vacantLandForSaleValue: {
        title: 'سرمایہ کاری یا فروخت کے لیے خالی پلاٹ',
        shortDesc: 'ایسا پلاٹ جو قیمت بڑھنے پر بیچنے یا سرمایہ محفوظ رکھنے کے لیے خریدا ہو۔',
        whatIsIt: 'خالی زمین یا پلاٹ جو منافع پر فروخت کرنے کی نیت سے خریدا گیا ہو۔',
        islamicRuling: 'اگر خریدتے وقت بیچنے کی نیت تھی تو ہر سال اس کی موجودہ بازاری قیمت پر زکوٰۃ واجب ہوگی۔',
        example: 'سرمایہ کاری کے لیے خریدا گیا خالی رہائشی یا کمرشل پلاٹ۔'
      },
      vacantLandPersonalUseValue: {
        title: 'اپنا ذاتی گھر بنانے کے لیے خریدا گیا پلاٹ',
        shortDesc: 'وہ پلاٹ جو صرف خود رہائش کے لیے گھر بنانے کی نیت سے لیا گیا ہو (معاف · اختیاری)۔',
        whatIsIt: 'ایسا پلاٹ جس پر آپ اپنے خاندان کے لیے گھر بنانا چاہتے ہیں، بیچنے کا ارادہ نہیں۔',
        islamicRuling: 'ذاتی رہائش کی نیت سے رکھا گیا پلاٹ زکوٰۃ سے 100% معاف ہے۔',
        example: 'وہ پلاٹ جہاں آپ مستقبل میں اپنا ذاتی مکان تعمیر کریں گے۔'
      }
    },

    businessTitle: '4. کاروباری سامان اور تجارتی اثاثے',
    businessSubtitle: 'دکانداروں، تاجروں، آن لائن کاروبار، فیکٹریوں اور کاروباری شراکت داروں کے لیے۔',
    businessSubtotal: 'کاروباری مجموعہ',
    fiqhBusinessBtn: 'کاروباری زکوٰۃ کے اصول',
    fiqhBusinessTitle: 'تجارت کے مال پر زکوٰۃ نکالنے کا آسان طریقہ',
    fiqhBusinessPoints: [
      'سامان کی قیمت آج کے تھوک (ہول سیل) نرخ پر لگائیں: فروخت کے لیے موجود مال کی قیمت آج کے بازار کے مطابق لگائیں۔',
      'شراکت داری (پارٹنرشپ): اگر آپ کاروبار میں 50% کے حصہ دار ہیں تو ہر خانے میں صرف اپنا 50% حصہ درج کریں۔',
      'دکان کی عمارت، مشینری اور گاڑیاں 100% معاف ہیں: کاروبار چلانے کے اوزاروں پر کوئی زکوٰۃ نہیں۔'
    ],
    businessFields: {
      businessInventoryWholesale: {
        title: 'فروخت کے لیے تیار تجارتی سامان (اسٹاک)',
        shortDesc: 'دکان، گودام یا آن لائن اسٹور میں بیچنے کے لیے موجود تمام تیار مال۔',
        whatIsIt: 'ہر وہ چیز جو گاہکوں کو بیچنے کے لیے رکھی گئی ہے۔ خراب یا پرانے مال کی قیمت آج کی حقیقی فروخت کے مطابق لگائیں۔',
        islamicRuling: 'سنن ابی داؤد (1562) کے مطابق نبی کریم ﷺ نے ہر اس چیز پر زکوٰۃ کا حکم دیا جو بیچنے کے لیے تیار کی جائے۔ قیمت آج کے ہول سیل نرخ پر لگائیں۔',
        example: 'دکان میں موجود کپڑے، کریانہ، الیکٹرانکس یا اسپیئر پارٹس۔'
      },
      businessRawMaterials: {
        title: 'خام مال اور زیرِ تیاری سامان',
        shortDesc: 'وہ کچا مال اور ادھ بنا سامان جس سے بیچنے والی چیز تیار ہوگی۔',
        whatIsIt: 'کپڑا، اجزاء، پیکنگ کا سامان اور زیرِ تکمیل مصنوعات جو براہِ راست فروخت ہونے والے مال کا حصہ بنیں گی۔',
        islamicRuling: 'جو خام مال حتمی مصنوعات کا حصہ بنتا ہے وہ قابلِ زکوٰۃ ہے (مثلاً درزی کا کپڑا یا بیکری کا آٹا)۔ ایندھن یا بجلی جیسی چیزیں معاف ہیں۔',
        example: 'گارمنٹس فیکٹری میں موجود ان سلا کپڑا یا تیاری کے مراحل میں موجود مال۔'
      },
      businessGoodsInTransit: {
        title: 'راستے میں موجود مال اور سپلائرز کو دی گئی پیشگی رقم',
        shortDesc: 'وہ مال جس کی قیمت ادا کر دی گئی ہے اور راستے میں ہے، یا نیا مال خریدنے کے لیے دیا گیا ایڈوانس۔',
        whatIsIt: 'سپلائر یا فیکٹری سے خریدا گیا سامان جو ابھی آپ تک پہنچ رہا ہے، یا مال کی خریداری کے لیے ادا کی گئی ایڈوانس رقم۔',
        islamicRuling: 'چونکہ یہ مال یا پیشگی رقم آپ کی ملکیت اور کاروباری سرمائے کا حصہ ہے، اس لیے اس پر بھی زکوٰۃ واجب ہے۔',
        example: 'تھوک فروش کو اگلے ہفتے آنے والے سامان کے لیے دیا گیا 100,000 ایڈوانس۔'
      },
      businessReceivablesDue: {
        title: 'گاہکوں کے ذمے واجب الادا رقم (ادھار فروخت)',
        shortDesc: 'ادھار بیچے گئے مال کی وہ رقم جو گاہکوں سے ملنے کی امید ہے۔',
        whatIsIt: 'قابلِ اعتماد گاہکوں سے وصول ہونے والے بل۔ ڈوبے ہوئے قرض اس میں شامل نہ کریں۔',
        islamicRuling: 'کاروباری وصولیاں جو ملنے کی امید ہو، ہر سال تجارتی اثاثوں میں شامل کی جاتی ہیں۔',
        example: 'مستقل گاہکوں کے ذمے بقایا بل۔'
      },
      businessCash: {
        title: 'کاروباری بینک اکاؤنٹ اور دکان کا گلہ (کیش)',
        shortDesc: 'کاروباری بینک اکاؤنٹ میں موجود رقم اور روزانہ کا نقد کیش۔',
        whatIsIt: 'دکان کے گلے میں موجود نقدی اور کاروباری اکاؤنٹ کا بیلنس (خیال رہے کہ حصہ 1 میں دوبارہ نہ گنا جائے)۔',
        islamicRuling: 'کاروبار چلانے کے لیے رکھی گئی نقد رقم 100% قابلِ زکوٰۃ ہے۔',
        example: 'کاروباری اکاؤنٹ کا بیلنس اور دکان کے کیش باکس میں موجود رقم۔'
      },
      businessPendingPayouts: {
        title: 'آن لائن اسٹور کی رکی ہوئی ادائیگیاں اور واپسی کے قابل ڈپازٹ',
        shortDesc: 'کوریئر یا آن لائن پلیٹ فارم پر رکی رقم اور دکان/بجلی کا قابلِ واپسی سیکیورٹی ڈپازٹ۔',
        whatIsIt: 'کیش آن ڈیلیوری (COD) کوریئر یا آن لائن اسٹور (Daraz/Amazon/Stripe) میں رکی رقم، اور دکان کی لیز کا سیکیورٹی ڈپازٹ جو واپس ملے گا۔',
        islamicRuling: 'کوریئر یا مارکیٹ پلیس کے پاس آپ کی واجب الادا رقم اور قابلِ واپسی سیکیورٹی ڈپازٹ آپ کی ملکیت ہیں، لہٰذا قابلِ زکوٰۃ ہیں۔',
        example: 'کوریئر کمپنی کی طرف سے آنے والی پیمنٹ یا دکان کا واپسی والا ایڈوانس۔'
      },
      businessFixedAssetsValue: {
        title: 'دکان کی عمارت، مشینری، گاڑیاں اور آلات',
        shortDesc: 'کاروبار چلانے کے اوزار۔ مکمل معاف — اختیاری۔',
        whatIsIt: 'آپ کی دکان یا دفتر کی عمارت، فیکٹری کی مشینیں، ڈیلیوری وین، کمپیوٹر، اے سی اور ریک/شیلف۔',
        islamicRuling: 'آلاتِ کاروبار (Fixed Assets) پر 0% زکوٰۃ ہے۔ یہ حوائجِ اصلیہ کی طرح مکمل معاف ہیں۔',
        example: 'سلائی مشینیں، ڈیلیوری موٹر سائیکل، لیپ ٹاپ اور ذاتی دکان۔'
      }
    },

    investmentsTitle: '5. حصص (شیئرز)، کرپٹو اور ریٹائرمنٹ فنڈز',
    investmentsSubtitle: 'اسٹاک مارکیٹ، میوچل فنڈز، ڈیجیٹل کرنسی اور قابلِ نکلوائی پینشن/پراویڈنٹ فنڈ۔',
    investmentsSubtotal: 'سرمایہ کاری کا مجموعہ',
    fiqhInvestmentsBtn: 'سرمایہ کاری کے اصول',
    fiqhInvestmentsTitle: 'شیئرز، کرپٹو اور پراویڈنٹ فنڈ پر زکوٰۃ کے احکام',
    fiqhInvestmentsPoints: [
      'قلیل مدتی ٹریڈنگ شیئرز: منافع کما کر بیچنے کے لیے خریدے گئے شیئرز اور کرپٹو کی کل قیمت پر 100% زکوٰۃ ہے۔',
      'طویل مدتی شیئرز (30% اصول): AAOIFI معیار 35 کے مطابق طویل مدتی منافع کے لیے رکھے گئے شیئرز کی کل قیمت کے تقریباً 30% حصے پر زکوٰۃ واجب ہوتی ہے۔',
      'پراویڈنٹ / ریٹائرمنٹ فنڈ: صرف وہ رقم شامل کریں جو آپ اس وقت نکلوا سکتے ہیں (ٹیکس اور کٹوتی نکال کر)۔'
    ],
    zakatable30Note: 'قابلِ زکوٰۃ 30% حصہ:',
    investmentFields: {
      sharesShortTermTrading: {
        title: 'قلیل مدتی ٹریڈنگ شیئرز اور فنڈز (100%)',
        shortDesc: 'خرید و فروخت (ٹریڈنگ) کے لیے رکھے گئے اسٹاکس یا میوچل فنڈز۔',
        whatIsIt: 'ایسے شیئرز یا فنڈز جو قیمت بڑھنے پر بیچنے کی نیت سے خریدے گئے ہوں۔',
        islamicRuling: 'مالِ تجارت کی طرح موجودہ بازاری قیمت پر 100% زکوٰۃ واجب ہے۔',
        example: 'روزمرہ یا قلیل مدتی اسٹاک ٹریڈنگ پورٹ فولیو۔'
      },
      sharesLongTermPassive: {
        title: 'طویل مدتی منافع والے شیئرز (30% اصول)',
        shortDesc: 'کل قیمت درج کریں؛ کیلکولیٹر خودکار طریقے سے 30% حصہ شمار کرے گا۔',
        whatIsIt: 'ایسے شیئرز جو سالانہ منافع (ڈیویڈنڈ) کے لیے طویل عرصے کے لیے رکھے گئے ہوں۔',
        islamicRuling: 'کمپنی کی فیکٹریوں اور عمارتوں پر زکوٰۃ نہیں ہوتی، صرف کمپنی کے نقد اور تجارتی مال پر ہوتی ہے، جس کا معیاری تخمینہ 30% ہے۔',
        example: '100,000 کے طویل مدتی شیئرز میں سے 30,000 پر زکوٰۃ لگے گی۔'
      },
      cryptoValue: {
        title: 'کرپٹو کرنسی اور ڈیجیٹل اثاثے',
        shortDesc: 'بٹ کوائن، ایتھیریم یا اسٹیبل کوائنز کی موجودہ قیمت۔',
        whatIsIt: 'آپ کے تمام ڈیجیٹل والٹس اور ایکسچینجز میں موجود کرپٹو کرنسی کی آج کی قیمت۔',
        islamicRuling: 'بچت یا تجارت کے لیے رکھی گئی ڈیجیٹل کرنسی پر 100% زکوٰۃ واجب ہے۔',
        example: 'USDT یا Bitcoin کی مقامی کرنسی میں قیمت۔'
      },
      accessibleRetirementFunds: {
        title: 'نکلوایا جا سکنے والا پینشن / پراویڈنٹ فنڈ',
        shortDesc: 'وہ رقم جو آپ آج ٹیکس اور کٹوتی کے بعد نکلوا سکتے ہیں۔',
        whatIsIt: 'اختیاری پینشن یا پراویڈنٹ فنڈ کا وہ حصہ جسے آپ اس وقت نکالنے کا اختیار رکھتے ہیں۔',
        islamicRuling: 'صرف قابلِ رسائی رقم پر زکوٰۃ ہے۔ جو فنڈ ریٹائرمنٹ تک بند ہو، اس کی زکوٰۃ رقم ملنے پر دی جائے گی۔',
        example: 'پراویڈنٹ فنڈ کی وہ رقم جو اس وقت نکلوائی جا سکتی ہو۔'
      }
    },

    liabilitiesTitle: '6. واجب الادا بل اور فوری قرضے (منہا ہونے والی رقم)',
    liabilitiesSubtitle: 'وہ فوری قرض اور بل جو ابھی یا اس سال ادا کرنے ہیں، یہ کل مال میں سے کم ہو جائیں گے۔',
    liabilitiesSubtotal: 'کل منہا رقم',
    fiqhLiabilitiesBtn: 'قرض منہا کرنے کے اصول',
    fiqhLiabilitiesTitle: 'کون سے قرض زکوٰۃ سے منہا کیے جا سکتے ہیں؟',
    fiqhLiabilitiesPoints: [
      'منہا ہونے والے قرض: موجودہ بجلی گیس کے بل، کریڈٹ کارڈ کا واجب الادا بل، سپلائرز کے بل اور اس سال کی قسط۔',
      'پورا طویل مدتی ہاؤس لون منہا نہ کریں: AAOIFI اور فقہ اکیڈمی کے مطابق 20 سالہ گھر کے قرض کی پوری رقم منہا نہیں کی جا سکتی، صرف رواں ماہ یا سال کی قسط منہا ہوگی۔'
    ],
    liabilityFields: {
      billsAndUtilitiesDue: {
        title: 'فوری گھریلو بل اور واجب الادا اخراجات',
        shortDesc: 'بجلی، گیس، پانی، کرایہ یا علاج کے فوری واجب الادا بل۔',
        whatIsIt: 'وہ ضروری گھریلو بل جو آ چکے ہیں اور فوری طور پر ادا کرنے ہیں۔',
        islamicRuling: 'زکوٰۃ کی تاریخ پر واجب الادا فوری اخراجات قابلِ زکوٰۃ دولت میں سے منہا ہوتے ہیں۔',
        example: 'اس ہفتے ادا ہونے والا بجلی کا بل یا گھر کا کرایہ۔'
      },
      creditCardsDueNow: {
        title: 'کریڈٹ کارڈ کا موجودہ واجب الادا بل',
        shortDesc: 'کریڈٹ کارڈ پر کی گئی خریداری کی وہ رقم جو اس ماہ ادا کرنی ہے۔',
        whatIsIt: 'موجودہ بلنگ سائیکل کا کریڈٹ کارڈ بیلنس۔',
        islamicRuling: 'بینک کا فوری واجب الادا قرض زکوٰۃ نکالنے سے پہلے منہا کیا جاتا ہے۔',
        example: 'اس ماہ ادا ہونے والا کریڈٹ کارڈ بل۔'
      },
      shortTermDebtInstallmentsDue: {
        title: 'قرض کی قسط (صرف رواں ماہ / سال)',
        shortDesc: 'ذاتی قرض یا اس سال کی واجب الادا قسط (پورا 20 سالہ قرض نہ لکھیں)۔',
        whatIsIt: 'لوگوں سے لیا ہوا فوری قرض یا گاڑی/گھر کی فنانسنگ کی اس سال کی قسط۔',
        islamicRuling: 'مستند فقہاء کے مطابق صرف رواں سال یا فوری واجب الادا قسط منہا کی جا سکتی ہے۔',
        example: 'اس سال واپس کرنا والا ذاتی قرض یا اس ماہ کی قسط۔'
      },
      businessPayablesDue: {
        title: 'تاجروں کے بل اور ملازمین کی واجب الادا تنخواہیں',
        shortDesc: 'سپلائرز کے واجب الادا پیسے اور عملے کی تنخواہیں یا دکان کا کرایہ۔',
        whatIsIt: 'کاروبار کے لیے ادھار لیے گئے مال کی باقی رقم اور ملازمین کی بقایا تنخواہیں۔',
        islamicRuling: 'جائز تجارتی قرضے کاروبار کے قابلِ زکوٰۃ مال سے منہا ہو جاتے ہیں۔',
        example: 'مال سپلائر کا واجب الادا بل جو ابھی ادا کرنا باقی ہے۔'
      }
    },

    summaryHeader: 'آپ کی زکوٰۃ کا خلاصہ',
    totalZakatPayable: 'کل واجب الادا زکوٰۃ',
    summaryEligibleText: 'دولت نصاب سے زیادہ ہے۔ سال پورا ہونے پر زکوٰۃ فرض ہے۔',
    summaryBelowText: 'نصاب سے کم ہے۔ فی الحال زکوٰۃ فرض نہیں۔',
    grossAssetsLabel: 'کل قابلِ زکوٰۃ اثاثے',
    lessLiabilitiesLabel: 'منہا: فوری واجب الادا قرض',
    netWealthLabel: 'خالص قابلِ زکوٰۃ دولت',
    nisabBenchmarkLabel: 'مقررہ نصاب',
    nisabMeterLabel: 'نصاب کا معیار',
    itemsConfirmedLabel: 'درج شدہ تصدیق شدہ مدات',
    confirmedOnlyNotice: 'درج کی گئی رقم "تصدیق کریں" دبانے کے بعد شامل ہوگی۔ خالی خانوں کی تصدیق ضروری نہیں۔',
    printIncompleteError: 'آپ نے کچھ خانوں میں رقم درج کی ہے مگر تصدیق نہیں کی۔ چالان پرنٹ کرنے سے پہلے ان کی تصدیق کریں یا خالی کر دیں۔',
    jumpToMissingBtn: 'غیر تصدیق شدہ خانے پر جائیں',
    allocateAsnafBtn: 'مستحقین میں تقسیم کریں (8 مصارف)',
    printSummaryBtn: 'زکوٰۃ چالان پرنٹ / ڈاؤن لوڈ کریں',
    assetsBreakdownTitle: 'اثاثوں کی تفصیل',
    breakdownCash: 'نقد اور بینک',
    breakdownGold: 'سونا',
    breakdownSilver: 'چاندی',
    breakdownProperty: 'جائیداد اور کرایہ',
    breakdownBusiness: 'کاروباری مال',
    breakdownInvestments: 'سرمایہ کاری و کرپٹو',
    summaryVerseText: '"ان کے مالوں میں سے صدقہ (زکوٰۃ) لیجیے جس کے ذریعے آپ انہیں پاک اور بابرکت کر دیں..."',
    summaryVerseRef: 'سورۃ التوبہ (9:103)',

    teachingsModalTitle: 'قرآن و حدیث کے مستند دلائل',
    teachingsModalSubtitle: 'قرآن مجید، صحیح احادیث اور فقہی اجماع سے براہِ راست دلائل۔',
    filterAll: 'تمام',
    filterQuran: 'قرآن',
    filterHadith: 'حدیث',
    filterFiqh: 'فقہی مسائل',
    filterIneligible: 'نااہل افراد',
    ineligibleTitle: 'کن لوگوں کو زکوٰۃ نہیں دی جا سکتی',
    ineligibleDesc: 'شریعت نے زکوٰۃ کے مستحقین کی واضح حدود مقرر کی ہیں تاکہ خاندانی ذمہ داریاں برقرار رہیں۔',
    translationLabel: 'ترجمہ:',
    applicationLabel: 'عملی رہنمائی:',
    closeBtn: 'بند کریں',

    asnafModalTitle: 'زکوٰۃ کے 8 قرآنی مصارف (مستحقین)',
    asnafModalSubtitle: 'سورۃ التوبہ (9:60) میں اللہ تعالیٰ کے مقرر کردہ مستحقین۔ اپنی زکوٰۃ تقسیم کریں۔',
    totalCalculatedZakat: 'کل واجب الادا زکوٰۃ:',
    allocatedLabel: 'تقسیم شدہ:',
    remainingLabel: 'باقی:',
    splitEquallyBtn: 'سب میں برابر تقسیم (1/8)',
    examplesPrefix: 'مثالیں:',
    allocateLabel: 'مختص کریں:',
    asnafFooterNote: '* آپ ضرورت کے مطابق ایک یا ایک سے زیادہ مصارف میں زکوٰۃ دے سکتے ہیں۔',
    donePlanningBtn: 'مکمل',

    receiptHeaderTitle: 'مستند زکوٰۃ چالان',
    receiptTitle: 'مستند زکوٰۃ چالان / حسابی بیان',
    receiptSubtitle: 'قرآن و سنت کی روشنی میں زکوٰۃ کی مکمل تفصیلی رسید',
    printSavePdfBtn: 'پرنٹ کریں',
    downloadChalanBtn: 'PDF ڈاؤن لوڈ کریں',
    downloadImageBtn: 'تصویر محفوظ کریں',
    exportingLabel: 'تیار ہو رہا ہے...',
    assessmentDateLabel: 'تاریخ',
    chalanRefLabel: 'چالان نمبر',
    nisabBasisLabel: 'نصاب کا معیار',
    calendarBasisLabel: 'زکوٰۃ کا سال',
    schoolRuleLabel: 'زیورات کا مسلک',
    fardhPayableLabel: 'کل واجب الادا زکوٰۃ (فرض)',
    rateAppliedLabel: 'خالص قابلِ زکوٰۃ دولت پر شرح',
    calculationFormulaLabel: 'حساب کا فارمولا',
    assetLiabilityTableTitle: 'ہر مد کی مکمل تفصیل',
    categoryCol: 'اثاثہ / مد',
    valueCol: 'رقم',
    exemptStatusLabel: 'معاف (0% زکوٰۃ)',
    zakatableStatusLabel: 'قابلِ زکوٰۃ',
    receiptExemptionNote: 'ذاتی رہائشی گھر، ذاتی گھر کا پلاٹ اور کاروباری مشینری/آلات زکوٰۃ سے 100% معاف ہیں (صحیح البخاری 1463)۔',

    faqTitle: 'زکوٰۃ سے متعلق عام سوالات',
    faqSourceLabel: 'حوالہ:',
    faqs: [
      {
        question: 'میرا اپنا رہائشی گھر زکوٰۃ سے معاف کیوں ہے؟',
        answer: 'بنیادی انسانی ضروریات (حوائجِ اصلیہ) مثلاً رہائشی گھر، ذاتی گاڑی، کپڑے اور گھر کا فرنیچر قیمت جتنی بھی ہو، زکوٰۃ سے 100% معاف ہیں۔',
        source: 'صحیح البخاری (1463)، صحیح مسلم (982)'
      },
      {
        question: 'کرایہ پر دیے ہوئے گھر یا دکان کی زکوٰۃ کیسے نکالیں؟',
        answer: 'عمارت کی قیمت پر 0% زکوٰۃ ہے۔ صرف اس خالص کرایہ پر 2.5% زکوٰۃ ہے جو سال پورا ہونے پر آپ کے پاس نقد یا بینک میں بچا ہو۔',
        source: 'اسلامی فقہ اکیڈمی قرارداد نمبر 2'
      },
      {
        question: 'تولہ اور گرام کا حساب کیسے ہوتا ہے؟',
        answer: '1 تولہ 11.6638 گرام کے برابر ہے۔ سونے کا نصاب 85 گرام (7.5 تولہ) اور چاندی کا نصاب 595 گرام (52.5 تولہ) ہے۔ آپ اوپر سے پیمانہ بدل سکتے ہیں۔',
        source: 'اجماعِ فقہاء'
      },
      {
        question: 'کیا میں والدین، بچوں یا بیوی کو زکوٰۃ دے سکتا ہوں؟',
        answer: 'نہیں۔ والدین، دادا دادی، اولاد اور بیوی کو زکوٰۃ نہیں دی جا سکتی کیونکہ ان کا نفقہ آپ پر فرض ہے۔ البتہ مستحق بہن بھائیوں، چچا، خالہ اور دیگر رشتہ داروں کو دینا دوہرے ثواب کا باعث ہے۔',
        source: 'جامع الترمذی (658)، صحیح البخاری (1466)'
      }
    ],

    footerVerse: '"اور نماز قائم کرو اور زکوٰۃ ادا کرو" (سورۃ البقرہ 2:43)',
    footerDisclaimer: 'اسلامی زکوٰۃ کیلکولیٹر · قرآن، صحیح حدیث اور فقہی اجماع کی روشنی میں',
    footerVerified: 'مستند شرعی معیار',

    references: [
      {
        id: 'obligation-quran-1',
        topic: 'زکوٰۃ بطورِ تیسرا رکنِ اسلام',
        sourceType: 'Quran',
        reference: 'سورۃ البقرہ (2:43)',
        arabicText: 'وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ',
        translation: 'اور نماز قائم کرو اور زکوٰۃ ادا کرو اور رکوع کرنے والوں کے ساتھ رکوع کرو۔',
        explanation: 'قرآن مجید میں زکوٰۃ کو نماز کے ساتھ ذکر کیا گیا ہے جو روح اور مال دونوں کی پاکیزگی کا ذریعہ ہے۔'
      },
      {
        id: 'purification-quran-2',
        topic: 'مال کی پاکیزگی اور برکت',
        sourceType: 'Quran',
        reference: 'سورۃ التوبہ (9:103)',
        arabicText: 'خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا',
        translation: 'ان کے مالوں میں سے صدقہ لیجیے جس سے آپ انہیں پاک کریں اور برکت دیں۔',
        explanation: 'زکوٰۃ ادا کرنے سے باقی ماندہ مال پاک ہوتا ہے اور اس میں برکت و حفاظت آتی ہے۔'
      },
      {
        id: 'rate-2-5',
        topic: '2.5% (چالیسواں حصہ) شرعی شرح',
        sourceType: 'Hadith',
        reference: 'سنن ابی داؤد (1573) و صحیح البخاری (1454)',
        arabicText: 'فِي الرِّقَةِ رُبْعُ الْعُشْرِ',
        translation: 'چاندی اور نقدی میں چالیسواں حصہ (2.5%) واجب ہے۔',
        explanation: 'نقدی، سونا، چاندی اور تجارتی مال پر سالانہ زکوٰۃ 2.5% مقرر ہے۔'
      },
      {
        id: 'personal-residence-exempt',
        topic: 'ذاتی گھر اور ضروریات کا استثناء',
        sourceType: 'Hadith',
        reference: 'صحیح البخاری (1463) و صحیح مسلم (982)',
        arabicText: 'لَيْسَ عَلَى الْمُسْلِمِ فِي عَبْدِهِ وَلَا فَرَسِهِ صَدَقَةٌ',
        translation: 'مسلمان پر اس کے غلام اور گھوڑے (ذاتی سواری) میں کوئی زکوٰۃ نہیں۔',
        explanation: 'رہائشی گھر، ذاتی گاڑی، گھریلو سامان اور کاروبار کے اوزار زکوٰۃ سے 100% معاف ہیں۔'
      },
      {
        id: 'rental-property-rule',
        topic: 'کرایہ کی جائیداد بمقابلہ فروخت کی جائیداد',
        sourceType: 'Fiqh Consensus',
        reference: 'اسلامی فقہ اکیڈمی (OIC)',
        translation: 'کرایہ والی عمارت معاف ہے؛ زکوٰۃ صرف بچے ہوئے خالص کرایہ پر واجب ہے۔',
        explanation: 'عمارت کی قیمت پر زکوٰۃ نہیں، صرف سال کے آخر میں بچے ہوئے کرایہ پر زکوٰۃ ہے۔'
      },
      {
        id: 'business-inventory-rule',
        topic: 'تجارتی سامان (عروضِ تجارت)',
        sourceType: 'Hadith',
        reference: 'سنن ابی داؤد (1562)',
        arabicText: 'أَمَرَنَا رَسُولُ اللَّهِ ﷺ أَنْ نُخْرِجَ الصَّدَقَةَ مِنَ الَّذِي نُعِدُّ لِلْبَيْعِ',
        translation: 'رسول اللہ ﷺ نے ہمیں اس مال سے زکوٰۃ نکالنے کا حکم دیا جو ہم بیچنے کے لیے تیار کرتے ہیں۔',
        explanation: 'دکان کے مال کی قیمت آج کے تھوک نرخ پر لگائی جائے گی، جبکہ دکان و مشینری معاف ہیں۔'
      }
    ],
    asnafList: [
      { id: 'al-fuqara', nameArabic: 'الْفُقَرَاء', nameEnglish: 'فقراء (انتہائی غریب)', description: 'جن کے پاس بنیادی خوراک، لباس اور رہائش کے وسائل نہ ہوں۔', modernExamples: 'بے گھر خاندان، بے سہارا یتیم اور شدید تنگدست افراد۔' },
      { id: 'al-masakin', nameArabic: 'الْمَسَاكِين', nameEnglish: 'مساکین (ضرورت مند)', description: 'کم آمدنی والے افراد جن کی کمائی ضروریات پوری نہ کر سکے۔', modernExamples: 'مزدور اور سفید پوش طبقہ جو اخراجات پورے کرنے سے قاصر ہو۔' },
      { id: 'al-amilina-alayha', nameArabic: 'الْعَامِلِينَ عَلَيْهَا', nameEnglish: 'عاملینِ زکوٰۃ', description: 'زکوٰۃ جمع اور تقسیم کرنے پر مقرر مستند افراد۔', modernExamples: 'مستند رفاہی اداروں کا زکوٰۃ انتظامی عملہ۔' },
      { id: 'al-muallafatu-qulubuhum', nameArabic: 'الْمُؤَلَّفَةِ قُلُوبُهُمْ', nameEnglish: 'تالیفِ قلب (نو مسلم)', description: 'نو مسلم افراد جنہیں معاشی سہارے کی ضرورت ہو۔', modernExamples: 'ایسے نو مسلم جنہیں خاندانی بائیکاٹ یا مالی مشکلات کا سامنا ہو۔' },
      { id: 'fir-riqab', nameArabic: 'فِي الرِّقَاب', nameEnglish: 'گردنیں آزاد کرانا', description: 'غلامی یا جبری قید و مشقت سے آزادی دلانا۔', modernExamples: 'جبری مشقت یا قرض کے بدلے قید مزدوروں کی رہائی۔' },
      { id: 'al-gharimin', nameArabic: 'الْغَارِمِين', nameEnglish: 'مقروض افراد', description: 'ایسے افراد جو جائز قرض کے بوجھ تلے دبے ہوں اور ادا نہ کر سکیں۔', modernExamples: 'علاج یا قدرتی آفات کی وجہ سے قرض میں پھنسے خاندان۔' },
      { id: 'fi-sabilillah', nameArabic: 'فِي سَبِيلِ اللَّهِ', nameEnglish: 'فی سبیل اللہ', description: 'دین کی اشاعت، دینی تعلیم اور فلاحِ عامہ کے مستحق کام۔', modernExamples: 'مستحق طلبائے علمِ دین اور دینی مدارس کی مدد۔' },
      { id: 'ibn-as-sabil', nameArabic: 'ابْنِ السَّبِيل', nameEnglish: 'مسافر', description: 'اپنے وطن سے دور مصیبت زدہ مسافر جس کا خرچ ختم ہو گیا ہو۔', modernExamples: 'سفر میں پھنسے ہوئے مسافر یا بے گھر مہاجرین۔' }
    ],
    ineligibleList: [
      'والدین اور دادا دادی / نانا نانی (اصول) — ان کی کفالت آپ پر ویسے ہی فرض ہے۔',
      'اولاد اور پوتے پوتیاں / نواسے نواسیاں (فروع)۔',
      'آپ کی شریکِ حیات (شوہر اپنی بیوی کو زکوٰۃ نہیں دے سکتا)۔',
      'صاحبِ نصاب امیر لوگ۔',
      'نبی کریم ﷺ کے خاندان (بنو ہاشم — صحیح مسلم 1072)۔'
    ]
  }
};
