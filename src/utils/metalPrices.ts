import { TROY_OZ_IN_GRAMS } from '../data/currencies';

export interface LiveMetalRates {
  goldUsdPerOz: number;
  silverUsdPerOz: number;
  fxFromUsd: Record<string, number>;
  /** Direct XAU price per troy oz by lowercase currency code (fallback source) */
  xauRatesByCurrency?: Record<string, number>;
  /** Direct XAG price per troy oz by lowercase currency code (fallback source) */
  xagRatesByCurrency?: Record<string, number>;
  fetchedAt: string;
}

const GOLD_API_XAU = 'https://api.gold-api.com/price/XAU';
const GOLD_API_XAG = 'https://api.gold-api.com/price/XAG';
const CURRENCY_API_USD =
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json';
const CURRENCY_API_XAU =
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/xau.json';
const CURRENCY_API_XAG =
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/xag.json';

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 8000): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      cache: 'no-store',
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function fetchOfficialMetalRates(): Promise<LiveMetalRates> {
  const [xauResult, xagResult, fxResult] = await Promise.allSettled([
    fetchJsonWithTimeout<{ price?: number; updatedAt?: string }>(GOLD_API_XAU),
    fetchJsonWithTimeout<{ price?: number; updatedAt?: string }>(GOLD_API_XAG),
    fetchJsonWithTimeout<{ date?: string; usd?: Record<string, number> }>(CURRENCY_API_USD),
  ]);

  const fxFromUsd: Record<string, number> =
    fxResult.status === 'fulfilled' && fxResult.value?.usd
      ? fxResult.value.usd
      : { usd: 1 };

  const primaryGoldOk =
    xauResult.status === 'fulfilled' &&
    typeof xauResult.value?.price === 'number' &&
    xauResult.value.price > 0;
  const primarySilverOk =
    xagResult.status === 'fulfilled' &&
    typeof xagResult.value?.price === 'number' &&
    xagResult.value.price > 0;

  if (primaryGoldOk && primarySilverOk) {
    return {
      goldUsdPerOz: xauResult.value.price as number,
      silverUsdPerOz: xagResult.value.price as number,
      fxFromUsd,
      fetchedAt:
        xauResult.value.updatedAt ||
        xagResult.value.updatedAt ||
        new Date().toISOString(),
    };
  }

  // Fallback to jsDelivr currency-api XAU/XAG feeds
  const [fallbackXau, fallbackXag] = await Promise.all([
    fetchJsonWithTimeout<{ date?: string; xau?: Record<string, number> }>(CURRENCY_API_XAU),
    fetchJsonWithTimeout<{ date?: string; xag?: Record<string, number> }>(CURRENCY_API_XAG),
  ]);

  const goldUsdPerOz =
    primaryGoldOk
      ? (xauResult.value.price as number)
      : fallbackXau?.xau?.usd || 0;
  const silverUsdPerOz =
    primarySilverOk
      ? (xagResult.value.price as number)
      : fallbackXag?.xag?.usd || 0;

  if (goldUsdPerOz <= 0 || silverUsdPerOz <= 0) {
    throw new Error('Official metal prices temporarily unavailable');
  }

  return {
    goldUsdPerOz,
    silverUsdPerOz,
    fxFromUsd,
    xauRatesByCurrency: fallbackXau?.xau,
    xagRatesByCurrency: fallbackXag?.xag,
    fetchedAt: fallbackXau?.date || new Date().toISOString(),
  };
}

export function computePerGramPricesForCurrency(
  rates: LiveMetalRates,
  currencyCode: string
): { goldPerGram: number; silverPerGram: number } | null {
  const code = currencyCode.toLowerCase();

  let goldPerOz: number | undefined;
  let silverPerOz: number | undefined;

  if (code === 'usd') {
    goldPerOz = rates.goldUsdPerOz;
    silverPerOz = rates.silverUsdPerOz;
  } else if (typeof rates.fxFromUsd[code] === 'number' && rates.fxFromUsd[code] > 0) {
    const fx = rates.fxFromUsd[code];
    goldPerOz = rates.goldUsdPerOz * fx;
    silverPerOz = rates.silverUsdPerOz * fx;
  } else if (
    rates.xauRatesByCurrency?.[code] &&
    rates.xagRatesByCurrency?.[code]
  ) {
    goldPerOz = rates.xauRatesByCurrency[code];
    silverPerOz = rates.xagRatesByCurrency[code];
  }

  if (!goldPerOz || !silverPerOz) {
    return null;
  }

  const goldPerGram = Number((goldPerOz / TROY_OZ_IN_GRAMS).toFixed(2));
  const silverPerGram = Number((silverPerOz / TROY_OZ_IN_GRAMS).toFixed(2));

  return { goldPerGram, silverPerGram };
}
