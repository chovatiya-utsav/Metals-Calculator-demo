import { regionalPrices as localRegionalPrices, countries as localCountries, currencySymbols as localCurrencySymbols } from '../data/prices';

export type NormalizedData = {
  regionalPrices: typeof localRegionalPrices;
  countries: typeof localCountries;
  currencySymbols: typeof localCurrencySymbols;
};

async function fetchPriceApi(): Promise<unknown> {
  try {
    const res = await fetch('/api/prices');
    if (!res.ok) throw new Error('Network error');
    return await res.json();
  } catch {
    // fallback to local mock data when API is unavailable
    return { regionalPrices: localRegionalPrices, countries: localCountries, currencySymbols: localCurrencySymbols };
  }
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function normalizeApiResponse(apiData: unknown): NormalizedData {
  // If API already returns the expected shaped object, use it (with fallbacks)
  if (isRecord(apiData) && 'regionalPrices' in apiData && 'countries' in apiData) {
    const a = apiData as {
      regionalPrices?: Record<string, unknown>;
      countries?: Record<string, string[]>;
      currencySymbols?: Record<string, string>;
    };

    return {
      regionalPrices: { ...localRegionalPrices, ...(a.regionalPrices as typeof localRegionalPrices) },
      countries: { ...localCountries, ...(a.countries || {}) },
      currencySymbols: { ...localCurrencySymbols, ...(a.currencySymbols || {}) }
    };
  }

  // If API returns an array of location objects, try to normalize flexibly
  if (Array.isArray(apiData)) {
    const regionalPrices: Record<string, unknown> = {};
    const countries: Record<string, string[]> = {};
    const currencySymbols: Record<string, string> = {};

    for (const raw of apiData) {
      if (!isRecord(raw)) continue;
      const item = raw as Record<string, unknown>;

      const country = String(item.country ?? item.countryName ?? item.country_code ?? 'Unknown');
      const state = String(item.state ?? item.region ?? item.stateName ?? '');
      const city = String(item.city ?? item.cityName ?? item.location ?? item.name ?? '');

      // Build a consistent key: "Country - City" (omit empty parts)
      const keyParts: string[] = [country];
      if (city) keyParts.push(city);
      else if (state) keyParts.push(state);
      const key = keyParts.join(' - ');

      // Price object detection and normalization
      if (isRecord(item.prices)) {
        regionalPrices[key] = item.prices;
      } else if (typeof item.gold !== 'undefined' || typeof item.silver !== 'undefined') {
        const goldObj: Record<string, unknown> | undefined = isRecord(item.gold) ? (item.gold as Record<string, unknown>) : undefined;
        const normalizedGold: Record<string, number> = {};
        if (goldObj) {
          for (const [k, v] of Object.entries(goldObj)) {
            const n = Number(v as unknown);
            if (!Number.isNaN(n)) normalizedGold[k] = n;
          }
        }

        const silverNum = typeof item.silver !== 'undefined' ? Number(item.silver as unknown) : undefined;
        regionalPrices[key] = { gold: Object.keys(normalizedGold).length ? normalizedGold : undefined, silver: typeof silverNum === 'number' && !Number.isNaN(silverNum) ? silverNum : undefined };
      }

      if (!countries[country]) countries[country] = [];
      countries[country].push(key);

      if (typeof item.currency === 'string') currencySymbols[key] = item.currency as string;
    }

    return {
      regionalPrices: { ...localRegionalPrices, ...(regionalPrices as typeof localRegionalPrices) },
      countries: { ...localCountries, ...countries },
      currencySymbols: { ...localCurrencySymbols, ...currencySymbols }
    };
  }

  // Default fallback
  return { regionalPrices: localRegionalPrices, countries: localCountries, currencySymbols: localCurrencySymbols };
}

export async function fetchAndNormalizePrices(): Promise<NormalizedData> {
  const apiData = await fetchPriceApi();
  return normalizeApiResponse(apiData);
}

// Build a map of Indian states -> list of full region keys (e.g. "India - Mumbai")
// Uses a small static lookup for common cities; unknown cities are grouped under "Other".
export function buildIndiaStateCityMap(countries: NormalizedData['countries']) {
  const mapping: Record<string, string[]> = {};
  const cityList = countries['India'] || [];

  const stateLookup: Record<string, string> = {
    'Mumbai': 'Maharashtra',
    'Delhi': 'Delhi',
    'Chennai': 'Tamil Nadu',
    'Kolkata': 'West Bengal',
    'Bangalore': 'Karnataka',
    'Bengaluru': 'Karnataka',
    'Hyderabad': 'Telangana',
    'Pune': 'Maharashtra',
    'Ahmedabad': 'Gujarat',
    'Jaipur': 'Rajasthan',
    'Lucknow': 'Uttar Pradesh',
    'Surat': 'Gujarat',
    'Kochi': 'Kerala',
    'Cochin': 'Kerala',
    'Bhopal': 'Madhya Pradesh',
    'Indore': 'Madhya Pradesh',
    'Noida': 'Uttar Pradesh'
    // extend as needed
  };

  for (const loc of cityList) {
    const parts = loc.split(' - ');
    const city = parts[1] || parts[0];
    const state = stateLookup[city] || 'Other';
    if (!mapping[state]) mapping[state] = [];
    mapping[state].push(loc); // store the full region key (matches regionalPrices keys)
  }

  return mapping;
}
