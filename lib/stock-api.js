// Stock Market API Integration using Financial Modeling Prep
// This module provides functions to fetch real-time stock market data

const FMP_API_KEY = process.env.FMP_API_KEY || 'demo'; // Use 'demo' for testing
const FMP_BASE_URL = 'https://financialmodelingprep.com/api/v3';

// Cache for stock data to reduce API calls
const cache = new Map();
const CACHE_DURATION = 60000; // 1 minute cache

/**
 * Fetch top gaining stocks
 * @returns {Promise<Array>} Array of top 5 gaining stocks
 */
export async function getTopGainers() {
  const cacheKey = 'top_gainers';

  // Check cache first
  if (cache.has(cacheKey)) {
    const cached = cache.get(cacheKey);
    if (Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }
  }

  try {
    const response = await fetch(
      `${FMP_BASE_URL}/stock_market/gainers?apikey=${FMP_API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch gainers');
    }

    const data = await response.json();
    const topGainers = data.slice(0, 5).map(stock => ({
      symbol: stock.symbol,
      name: stock.name,
      price: stock.price,
      change: stock.change,
      changesPercentage: stock.changesPercentage,
    }));

    // Cache the result
    cache.set(cacheKey, {
      data: topGainers,
      timestamp: Date.now(),
    });

    return topGainers;
  } catch (error) {
    console.error('Error fetching top gainers:', error);
    // Return mock data for demo purposes
    return getMockGainers();
  }
}

/**
 * Fetch top losing stocks
 * @returns {Promise<Array>} Array of top 5 losing stocks
 */
export async function getTopLosers() {
  const cacheKey = 'top_losers';

  // Check cache first
  if (cache.has(cacheKey)) {
    const cached = cache.get(cacheKey);
    if (Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }
  }

  try {
    const response = await fetch(
      `${FMP_BASE_URL}/stock_market/losers?apikey=${FMP_API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch losers');
    }

    const data = await response.json();
    const topLosers = data.slice(0, 5).map(stock => ({
      symbol: stock.symbol,
      name: stock.name,
      price: stock.price,
      change: stock.change,
      changesPercentage: stock.changesPercentage,
    }));

    // Cache the result
    cache.set(cacheKey, {
      data: topLosers,
      timestamp: Date.now(),
    });

    return topLosers;
  } catch (error) {
    console.error('Error fetching top losers:', error);
    // Return mock data for demo purposes
    return getMockLosers();
  }
}

/**
 * Get real-time quote for a specific stock
 * @param {string} symbol - Stock ticker symbol
 * @returns {Promise<Object>} Stock quote data
 */
export async function getStockQuote(symbol) {
  const cacheKey = `quote_${symbol}`;

  // Check cache first
  if (cache.has(cacheKey)) {
    const cached = cache.get(cacheKey);
    if (Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }
  }

  try {
    const response = await fetch(
      `${FMP_BASE_URL}/quote/${symbol}?apikey=${FMP_API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch quote for ${symbol}`);
    }

    const data = await response.json();
    const quote = data[0];

    const quoteData = {
      symbol: quote.symbol,
      name: quote.name,
      price: quote.price,
      change: quote.change,
      changesPercentage: quote.changesPercentage,
      dayLow: quote.dayLow,
      dayHigh: quote.dayHigh,
      yearHigh: quote.yearHigh,
      yearLow: quote.yearLow,
      marketCap: quote.marketCap,
      volume: quote.volume,
    };

    // Cache the result
    cache.set(cacheKey, {
      data: quoteData,
      timestamp: Date.now(),
    });

    return quoteData;
  } catch (error) {
    console.error(`Error fetching quote for ${symbol}:`, error);
    return null;
  }
}

// Mock data for demo/testing purposes
function getMockGainers() {
  return [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      price: 195.50,
      change: 5.25,
      changesPercentage: 2.76,
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corporation',
      price: 378.90,
      change: 8.45,
      changesPercentage: 2.28,
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      price: 142.30,
      change: 3.10,
      changesPercentage: 2.23,
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corporation',
      price: 495.20,
      change: 9.80,
      changesPercentage: 2.02,
    },
    {
      symbol: 'TSLA',
      name: 'Tesla, Inc.',
      price: 242.80,
      change: 4.50,
      changesPercentage: 1.89,
    },
  ];
}

function getMockLosers() {
  return [
    {
      symbol: 'META',
      name: 'Meta Platforms, Inc.',
      price: 325.40,
      change: -8.60,
      changesPercentage: -2.57,
    },
    {
      symbol: 'AMZN',
      name: 'Amazon.com, Inc.',
      price: 148.20,
      change: -3.80,
      changesPercentage: -2.50,
    },
    {
      symbol: 'NFLX',
      name: 'Netflix, Inc.',
      price: 445.60,
      change: -10.40,
      changesPercentage: -2.28,
    },
    {
      symbol: 'AMD',
      name: 'Advanced Micro Devices',
      price: 118.50,
      change: -2.50,
      changesPercentage: -2.07,
    },
    {
      symbol: 'INTC',
      name: 'Intel Corporation',
      price: 42.30,
      change: -0.85,
      changesPercentage: -1.97,
    },
  ];
}

/**
 * Get stocks by market cap category
 * @param {string} capType - 'small', 'mid', or 'large'
 * @returns {Promise<Object>} Object with gainers and losers arrays
 */
export async function getMarketCapStocks(capType) {
  // For simplicity with the free FMP API, we'll show the same live gainers/losers
  // for all market cap categories (Large, Mid, Small)
  // This avoids the need for market cap filtering which requires additional API calls

  try {
    // Fetch live gainers and losers
    const [gainers, losers] = await Promise.all([
      getTopGainers(),
      getTopLosers()
    ]);

    return {
      gainers: gainers || [],
      losers: losers || [],
    };
  } catch (error) {
    console.error(`Error fetching market cap stocks (${capType}):`, error);

    // Fallback to mock data if API fails
    return getMockMarketCapStocks(capType);
  }
}

// Fallback mock data function
function getMockMarketCapStocks(capType) {
  const stocksByMarketCap = {
    small: {
      gainers: [
        { symbol: 'IRCTC', name: 'Indian Railway Catering', price: 785.50, change: 18.25, changesPercentage: 2.38, marketCap: 6280 },
        { symbol: 'ZOMATO', name: 'Zomato Limited', price: 142.30, change: 3.10, changesPercentage: 2.23, marketCap: 12450 },
        { symbol: 'PAYTM', name: 'One97 Communications', price: 895.60, change: 19.40, changesPercentage: 2.21, marketCap: 5680 },
        { symbol: 'POLICYBZR', name: 'PB Fintech Limited', price: 1245.80, change: 25.60, changesPercentage: 2.10, marketCap: 5590 },
        { symbol: 'NYKAA', name: 'FSN E-Commerce', price: 178.90, change: 3.50, changesPercentage: 2.00, marketCap: 5120 },
      ],
      losers: [
        { symbol: 'VIJAYA', name: 'Vijaya Diagnostic', price: 542.30, change: -14.20, changesPercentage: -2.55, marketCap: 4580 },
        { symbol: 'LICI', name: 'Life Insurance Corp', price: 895.40, change: -22.60, changesPercentage: -2.46, marketCap: 5670 },
        { symbol: 'DELHIVERY', name: 'Delhivery Limited', price: 385.20, change: -9.30, changesPercentage: -2.36, marketCap: 2890 },
        { symbol: 'CARTRADE', name: 'CarTrade Tech', price: 1125.60, change: -26.40, changesPercentage: -2.29, marketCap: 1750 },
        { symbol: 'EASEMYTRIP', name: 'Easy Trip Planners', price: 42.80, change: -0.95, changesPercentage: -2.17, marketCap: 2340 },
      ],
    },
    mid: {
      gainers: [
        { symbol: 'ADANIPORTS', name: 'Adani Ports & SEZ', price: 1285.50, change: 32.25, changesPercentage: 2.57, marketCap: 28950 },
        { symbol: 'GAIL', name: 'GAIL India Limited', price: 195.80, change: 4.60, changesPercentage: 2.40, marketCap: 12780 },
        { symbol: 'INDIGO', name: 'InterGlobe Aviation', price: 3245.60, change: 75.40, changesPercentage: 2.38, marketCap: 12450 },
        { symbol: 'PIDILITIND', name: 'Pidilite Industries', price: 2785.90, change: 62.10, changesPercentage: 2.28, marketCap: 13890 },
        { symbol: 'GODREJCP', name: 'Godrej Consumer', price: 1145.30, change: 24.80, changesPercentage: 2.21, marketCap: 11750 },
      ],
      losers: [
        { symbol: 'VEDL', name: 'Vedanta Limited', price: 385.20, change: -10.15, changesPercentage: -2.57, marketCap: 14320 },
        { symbol: 'SAIL', name: 'Steel Authority', price: 118.50, change: -3.05, changesPercentage: -2.51, marketCap: 4890 },
        { symbol: 'NMDC', name: 'NMDC Limited', price: 225.40, change: -5.70, changesPercentage: -2.47, marketCap: 6590 },
        { symbol: 'COALINDIA', name: 'Coal India Limited', price: 445.60, change: -11.05, changesPercentage: -2.42, marketCap: 27450 },
        { symbol: 'ONGC', name: 'Oil & Natural Gas', price: 285.30, change: -6.90, changesPercentage: -2.36, marketCap: 35890 },
      ],
    },
    large: {
      gainers: [
        { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2895.50, change: 72.25, changesPercentage: 2.56, marketCap: 195850 },
        { symbol: 'TCS', name: 'Tata Consultancy', price: 3785.90, change: 89.45, changesPercentage: 2.42, marketCap: 138950 },
        { symbol: 'HDFCBANK', name: 'HDFC Bank Limited', price: 1685.30, change: 38.10, changesPercentage: 2.31, marketCap: 128450 },
        { symbol: 'INFY', name: 'Infosys Limited', price: 1545.60, change: 34.50, changesPercentage: 2.28, marketCap: 64280 },
        { symbol: 'ICICIBANK', name: 'ICICI Bank Limited', price: 1125.80, change: 24.45, changesPercentage: 2.22, marketCap: 79120 },
      ],
      losers: [
        { symbol: 'BHARTIARTL', name: 'Bharti Airtel', price: 1485.40, change: -39.60, changesPercentage: -2.60, marketCap: 84590 },
        { symbol: 'ITC', name: 'ITC Limited', price: 445.20, change: -11.55, changesPercentage: -2.53, marketCap: 55670 },
        { symbol: 'SBIN', name: 'State Bank of India', price: 785.60, change: -20.05, changesPercentage: -2.49, marketCap: 70120 },
        { symbol: 'BAJFINANCE', name: 'Bajaj Finance', price: 6845.30, change: -172.40, changesPercentage: -2.46, marketCap: 42350 },
        { symbol: 'AXISBANK', name: 'Axis Bank Limited', price: 1145.50, change: -28.25, changesPercentage: -2.41, marketCap: 35280 },
      ],
    },
  };

  const capData = stocksByMarketCap[capType] || stocksByMarketCap.large;

  return {
    gainers: capData.gainers.slice(0, 5),
    losers: capData.losers.slice(0, 5),
  };
}
