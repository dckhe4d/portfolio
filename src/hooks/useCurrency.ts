import { useState, useEffect } from 'react';

interface CurrencyData {
  code: string;
  symbol: string;
  prices: {
    landing: number | string;
    business: number | string;
    custom: string;
  };
}

const currencyMap: Record<string, CurrencyData> = {
  IN: {
    code: 'INR',
    symbol: '₹',
    prices: { landing: 3000, business: 6000, custom: "Let's Talk" },
  },
  US: {
    code: 'USD',
    symbol: '$',
    prices: { landing: 80, business: 150, custom: "Let's Talk" },
  },
  GB: {
    code: 'GBP',
    symbol: '£',
    prices: { landing: 65, business: 120, custom: "Let's Talk" },
  },
  // European countries
  DE: { code: 'EUR', symbol: '€', prices: { landing: 75, business: 140, custom: "Let's Talk" } },
  FR: { code: 'EUR', symbol: '€', prices: { landing: 75, business: 140, custom: "Let's Talk" } },
  IT: { code: 'EUR', symbol: '€', prices: { landing: 75, business: 140, custom: "Let's Talk" } },
  ES: { code: 'EUR', symbol: '€', prices: { landing: 75, business: 140, custom: "Let's Talk" } },
  // Other major markets
  CA: { code: 'CAD', symbol: 'C$', prices: { landing: 110, business: 210, custom: "Let's Talk" } },
  AU: { code: 'AUD', symbol: 'A$', prices: { landing: 125, business: 240, custom: "Let's Talk" } },
  AE: { code: 'AED', symbol: 'د.إ', prices: { landing: 295, business: 550, custom: "Let's Talk" } },
  SG: { code: 'SGD', symbol: 'S$', prices: { landing: 110, business: 200, custom: "Let's Talk" } },
};

const defaultCurrency: CurrencyData = {
  code: 'USD',
  symbol: '$',
  prices: { landing: 80, business: 150, custom: "Let's Talk" },
};

export const useCurrency = () => {
  const [currency, setCurrency] = useState<CurrencyData>(defaultCurrency);
  const [loading, setLoading] = useState(true);
  const [countryCode, setCountryCode] = useState<string | null>(null);

  useEffect(() => {
    const detectCountry = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        const code = data.country_code;
        setCountryCode(code);
        setCurrency(currencyMap[code] || defaultCurrency);
      } catch (error) {
        console.log('Could not detect country, using default currency');
        setCurrency(defaultCurrency);
      } finally {
        setLoading(false);
      }
    };

    detectCountry();
  }, []);

  const formatPrice = (type: 'landing' | 'business' | 'custom'): string => {
    const price = currency.prices[type];
    if (typeof price === 'string') return price;
    return `${currency.symbol}${price.toLocaleString()}`;
  };

  return { currency, loading, countryCode, formatPrice };
};
