import axios from 'axios';

const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY;
const BASE_URL = 'https://finnhub.io/api/v1';

export const STOCKS = [
  { symbol: 'AAPL', name: 'Apple Inc.', exchange: 'NASDAQ' },
  { symbol: 'GOOGL', name: 'Alphabet (Google)', exchange: 'NASDAQ' },
  { symbol: 'MSFT', name: 'Microsoft Corporation', exchange: 'NASDAQ' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', exchange: 'NASDAQ' },
  { symbol: 'TSLA', name: 'Tesla Inc.', exchange: 'NASDAQ' },
];

export const fetchStockQuote = async (symbol) => {
  try {
    const response = await axios.get(`${BASE_URL}/quote`, {
      params: {
        symbol: symbol,
        token: API_KEY,
      },
    });

    const data = response.data;

    // Finnhub API response: c (current price), d (change), dp (percent change)
    if (!data || data.c === 0) {
      throw new Error('No data available for this symbol');
    }

    return {
      symbol: symbol,
      price: data.c,
      change: data.d,
      changePercent: data.dp,
    };
  } catch (error) {
    console.error(`Error fetching data for ${symbol}:`, error.message);
    throw error;
  }
};

export const fetchAllStocks = async () => {
  try {
    const promises = STOCKS.map(stock =>
      fetchStockQuote(stock.symbol)
        .then(data => ({
          ...stock,
          ...data,
        }))
        .catch(error => ({
          ...stock,
          error: true,
          errorMessage: error.message,
          price: 0,
          change: 0,
          changePercent: 0,
        }))
    );

    return await Promise.all(promises);
  } catch (error) {
    console.error('Error fetching all stocks:', error);
    throw error;
  }
};
