import { IslamicReference, AsnafRecipient } from '../types';

export const ISLAMIC_REFERENCES: IslamicReference[] = [
  {
    id: 'obligation-quran-1',
    topic: 'Obligation of Zakat as the 3rd Pillar',
    sourceType: 'Quran',
    reference: 'Surah Al-Baqarah (2:43)',
    arabicText: 'وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ',
    transliteration: 'Wa aqeemus-salata wa aatuz-zakata warka\'oo ma\'ar-raki\'een',
    translation: 'And establish prayer and give zakat and bow with those who bow.',
    explanation: 'Zakat is mentioned alongside Salah in over 30 verses in the Holy Quran, emphasizing that spiritual purification (Salah) and financial purification (Zakat) are inseparable pillars of Islam.'
  },
  {
    id: 'purification-quran-2',
    topic: 'Purification and Sanctification of Wealth',
    sourceType: 'Quran',
    reference: 'Surah At-Tawbah (9:103)',
    arabicText: 'خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا وَصَلِّ عَلَيْهِمْ ۖ إِنَّ صَلَاتَكَ سَكَنٌ لَّهُمْ ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ',
    transliteration: 'Khudh min amwalihim sadaqatan tutahhiruhum wa tuzakkeehim biha...',
    translation: 'Take from their wealth a charity by which you purify them and cause them increase, and invoke [Allah\'s blessings] upon them.',
    explanation: 'Zakat literally means "purification" and "growth". By paying Zakat, a Muslim purifies their remaining wealth from spiritual blight and greed, inviting divine blessings and protection.'
  },
  {
    id: 'warning-hoarding',
    topic: 'Solemn Warning Against Withholding Zakat',
    sourceType: 'Quran',
    reference: 'Surah At-Tawbah (9:34-35)',
    arabicText: 'وَالَّذِينَ يَكْنِزُونَ الذَّهَبَ وَالْفِضَّةَ وَلَا يُنفِقُونَهَا فِي سَبِيلِ اللَّهِ فَبَشِّرْهُم بِعَذَابٍ أَلِيمٍ',
    transliteration: 'Walladheena yaknizoonadh-dhahaba wal-fiddata wa la yunfiqoonaha fee sabeelillahi fabashshirhum bi \'adhabin aleem',
    translation: 'And those who hoard gold and silver and spend it not in the way of Allah - give them tidings of a painful punishment...',
    explanation: 'The Quran explicitly identifies hoarded wealth upon which due Zakat is unpaid as a grave spiritual transgression.'
  },
  {
    id: 'rate-2-5',
    topic: 'The 2.5% (1/40th) Standard Rate',
    sourceType: 'Hadith',
    reference: 'Sunan Abi Dawud (1573) & Sahih al-Bukhari (1454)',
    arabicText: 'فِي الرِّقَةِ رُبْعُ الْعُشْرِ',
    transliteration: 'Fir-riqati rub\'ul-\'ushr',
    translation: 'In silver currency, one-fortieth (2.5%) is due.',
    explanation: 'The Prophet Muhammad ﷺ and the Rightly Guided Caliphs fixed the annual Zakat rate on liquid monetary wealth, gold, silver, and trade merchandise at exactly 2.5% (one fortieth, or Rub\' al-\'Ushr).'
  },
  {
    id: 'hawl-rule',
    topic: 'The Condition of One Full Lunar Year (Hawl)',
    sourceType: 'Hadith',
    reference: 'Jami` at-Tirmidhi (631) & Sunan Ibn Majah (1792)',
    arabicText: 'لَا زَكَاةَ فِي مَالٍ حَتَّى يَحُولَ عَلَيْهِ الْحَوْلُ',
    transliteration: 'La zakata fee malin hatta yahoola \'alayhil-hawl',
    translation: 'No Zakat is due on property until a complete year (Hawl) passes over it.',
    explanation: 'For wealth to be subject to Zakat, it must have remained at or above the Nisab threshold for one complete Hijri (lunar) year (approx. 354 days). If calculating based on a solar calendar year (365.25 days), scholars (such as AAOIFI) apply a rate of 2.577% to account for the additional 11 days.'
  },
  {
    id: 'nisab-gold-silver',
    topic: 'Nisab Threshold for Gold and Silver',
    sourceType: 'Hadith',
    reference: 'Sahih al-Bukhari (1447) & Sunan Abi Dawud (1573)',
    arabicText: 'لَيْسَ فِيمَا دُونَ خَمْسِ أَوَاقٍ صَدَقَةٌ',
    transliteration: 'Laysa feema doona khamsi awaqin sadaqah',
    translation: 'There is no Zakat on less than five Awqiyah (200 silver dirhams ≈ 595g of silver) and twenty Dinars (≈ 85g of gold).',
    explanation: 'Nisab is the minimum threshold of wealth qualifying a person as wealthy enough to pay Zakat. For gold it is 85 grams (7.5 tolas / 20 mithqals). For silver it is 595 grams (52.5 tolas / 200 dirhams).'
  },
  {
    id: 'personal-residence-exempt',
    topic: 'Exemption of Personal Residence, Transport & Necessities (Al-Hajat Al-Asliyyah)',
    sourceType: 'Hadith',
    reference: 'Sahih al-Bukhari (1463) & Sahih Muslim (982)',
    arabicText: 'لَيْسَ عَلَى الْمُسْلِمِ فِي عَبْدِهِ وَلَا فَرَسِهِ صَدَقَةٌ',
    transliteration: 'Laysa \'alal-Muslimi fee \'abdihi wa la farasihi sadaqah',
    translation: 'A Muslim is not liable to pay Zakat on his servant or his horse.',
    explanation: 'All four schools of Islamic jurisprudence (Hanafi, Shafi\'i, Maliki, Hanbali) unanimously agree that basic personal assets—such as your primary house of residence, personal vehicle, household clothing, furniture, and tools of trade—are strictly EXEMPT from Zakat, regardless of their monetary valuation.'
  },
  {
    id: 'rental-property-rule',
    topic: 'Ruling on Rental Properties vs Resale Properties',
    sourceType: 'Fiqh Consensus',
    reference: 'Islamic Fiqh Academy (OIC) & Classical Jurists Consensus',
    translation: 'The fixed asset of a rental property is exempt from Zakat; Zakat is payable only on the unspent accumulated net rental yield.',
    explanation: 'A building purchased for leasing is treated like a productive non-zakatable capital asset. You do NOT pay 2.5% on the million-dollar building value. Instead, you pay 2.5% on whatever net rental income remains in your bank account or cash at your annual Zakat date (provided your total wealth meets Nisab). Conversely, if real estate was acquired specifically to flip/resell, its full current market value is zakatable merchandise.'
  },
  {
    id: 'business-inventory-rule',
    topic: 'Zakat on Commercial Merchandise (Urud al-Tijarah)',
    sourceType: 'Hadith',
    reference: 'Sunan Abi Dawud (1562) - Narration of Samurah ibn Jundub',
    arabicText: 'أَمَرَنَا رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ أَنْ نُخْرِجَ الصَّدَقَةَ مِنَ الَّذِي نُعِدُّ لِلْبَيْعِ',
    transliteration: 'Amarana Rasulullahi ﷺ an nukhrija as-sadaqata minal-ladhee nu\'iddu lil-bay\'',
    translation: 'The Messenger of Allah ﷺ commanded us to pay Zakat on that which we prepared for commercial sale.',
    explanation: 'Wholesale and retail inventory intended for resale is valued at its current wholesale market value on the valuation date. Fixed business equipment (office laptops, machinery, delivery trucks, warehouse buildings) are fully exempt.'
  },
  {
    id: 'jewelry-fiqh',
    topic: 'Fiqh Schools on Personal Gold & Silver Jewelry',
    sourceType: 'Fiqh Consensus',
    reference: 'Comparative Fiqh (Hanafi vs Shafi\'i, Maliki, Hanbali)',
    translation: 'Hanafi school: All gold and silver is zakatable. Jumhoor (Shafi\'i/Maliki/Hanbali): Customary personal-use jewelry is exempt.',
    explanation: 'According to Imam Abu Hanifah, gold and silver are inherently monetary (Thamaniyyah), so all gold and silver jewelry is subject to Zakat regardless of whether it is worn. According to the majority of scholars (Imam Malik, Imam Shafi\'i, Imam Ahmad), customary personal jewelry worn without extravagance is exempt, while bullion, ingots, coins, and hoarded investments are always zakatable. Our calculator lets you apply either opinion with full transparency.'
  }
];

export const ASNAF_RECIPIENTS: AsnafRecipient[] = [
  {
    id: 'al-fuqara',
    nameArabic: 'الْفُقَرَاء',
    nameTransliterated: 'Al-Fuqara',
    nameEnglish: 'The Destitute / Extreme Poor',
    description: 'Individuals who possess virtually no wealth, income, or material means of livelihood, unable to meet bare minimum survival necessities.',
    modernExamples: 'Homeless families, those suffering from famine, individuals without basic shelter or food.',
    quranReference: 'Surah At-Tawbah 9:60'
  },
  {
    id: 'al-masakin',
    nameArabic: 'الْمَسَاكِين',
    nameTransliterated: 'Al-Masakin',
    nameEnglish: 'The Working Poor / Needy',
    description: 'Individuals whose total income and accessible assets fall below the Nisab threshold and fail to adequately cover dignified living essentials.',
    modernExamples: 'Low-income wage earners struggling to cover modest food, clothing, utilities, and essential healthcare.',
    quranReference: 'Surah At-Tawbah 9:60'
  },
  {
    id: 'al-amilina-alayha',
    nameArabic: 'الْعَامِلِينَ عَلَيْهَا',
    nameTransliterated: 'Al-\'Amilina \'Alayha',
    nameEnglish: 'Zakat Administrators / Collectors',
    description: 'Appointed custodians, collectors, auditors, and distributors entrusted by legitimate authorities or credible charitable trusts to administer Zakat funds.',
    modernExamples: 'Salaries and logistical administrative costs of accredited non-profit Zakat relief staff.',
    quranReference: 'Surah At-Tawbah 9:60'
  },
  {
    id: 'al-muallafatu-qulubuhum',
    nameArabic: 'الْمُؤَلَّفَةِ قُلُوبُهُمْ',
    nameTransliterated: 'Al-Mu\'allafatu Qulubuhum',
    nameEnglish: 'Reconciling Hearts',
    description: 'New Muslims needing financial rehabilitation, community support, or individuals whose hearts are being softened towards Islam and mutual goodwill.',
    modernExamples: 'Financial aid for converts cut off by families, refugee resettlement, and humanitarian reconciliation.',
    quranReference: 'Surah At-Tawbah 9:60'
  },
  {
    id: 'fir-riqab',
    nameArabic: 'فِي الرِّقَاب',
    nameTransliterated: 'Fir-Riqab',
    nameEnglish: 'Freeing Captives & Bondage',
    description: 'Historically used to purchase freedom for slaves; in modern fiqh extended to victims of human trafficking, unjust captivity, and forced bonded labor.',
    modernExamples: 'Ransoming unlawfully detained individuals, liberating modern debt-bonded laborers, anti-trafficking rehabilitation.',
    quranReference: 'Surah At-Tawbah 9:60'
  },
  {
    id: 'al-gharimin',
    nameArabic: 'الْغَارِمِين',
    nameTransliterated: 'Al-Gharimin',
    nameEnglish: 'The Overburdened Debtors',
    description: 'Individuals burdened by legitimate, halal debts (medical emergency, catastrophic loss, basic housing) that they have no practical means to repay.',
    modernExamples: 'People facing imprisonment or bankruptcy from overwhelming hospital bills or natural disasters.',
    quranReference: 'Surah At-Tawbah 9:60'
  },
  {
    id: 'fi-sabilillah',
    nameArabic: 'فِي سَبِيلِ اللَّهِ',
    nameTransliterated: 'Fi Sabilillah',
    nameEnglish: 'In the Cause of Allah',
    description: 'Striving in legitimate defense, propagation of authentic Islamic knowledge, Da\'wah, religious education for underserved communities, and safeguarding the faith.',
    modernExamples: 'Support for full-time religious scholars/students in poverty, authentic Islamic educational institutions, public community defense.',
    quranReference: 'Surah At-Tawbah 9:60'
  },
  {
    id: 'ibn-as-sabil',
    nameArabic: 'ابْنِ السَّبِيل',
    nameTransliterated: 'Ibn As-Sabil',
    nameEnglish: 'The Stranded Traveler',
    description: 'A traveler stranded far from home who has run out of funds or lost access to their money, even if they might be wealthy in their home country.',
    modernExamples: 'Displaced refugees without immediate access to funds, stranded students or travelers facing emergency distress abroad.',
    quranReference: 'Surah At-Tawbah 9:60'
  }
];

export const INELIGIBLE_RECIPIENTS = [
  'Direct Ascendants: Your parents, grandparents, and great-grandparents (you are already religiously obligated to support them directly).',
  'Direct Descendants: Your children, grandchildren, and great-grandchildren.',
  'Your Spouse: A husband cannot give Zakat to his wife (he must provide for her maintenance).',
  'The Wealthy: Individuals whose net wealth currently meets or exceeds the Nisab threshold.',
  'Descendants of the Prophet\'s Family: The household of Banu Hashim and Banu al-Muttalib (as established in Sahih Muslim 1072).'
];
