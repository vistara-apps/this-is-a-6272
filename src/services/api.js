import axios from 'axios';
import OpenAI from 'openai';

// CoinGecko API for market data
const COINGECKO_BASE_URL = 'https://api.coingecko.com/api/v3';

// OpenAI for AI explanations
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const fetchMarketData = async () => {
  try {
    const response = await axios.get(`${COINGECKO_BASE_URL}/coins/markets`, {
      params: {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: 10,
        page: 1,
        sparkline: false,
        price_change_percentage: '24h,7d'
      }
    });

    return response.data.map(coin => ({
      symbol: coin.symbol.toUpperCase(),
      name: coin.name,
      price: coin.current_price,
      priceChange24h: coin.price_change_percentage_24h,
      priceChange7d: coin.price_change_percentage_7d_in_currency,
      marketCap: coin.market_cap,
      volume: coin.total_volume,
      image: coin.image,
      timestamp: new Date().toISOString()
    }));
  } catch (error) {
    console.error('Error fetching market data:', error);
    // Return mock data if API fails
    return getMockMarketData();
  }
};

export const generateAIExplanation = async (symbol, priceChange) => {
  try {
    const prompt = `Explain in simple terms why ${symbol} cryptocurrency ${priceChange > 0 ? 'increased' : 'decreased'} by ${Math.abs(priceChange).toFixed(2)}% in the last 24 hours. Keep the explanation under 100 words and beginner-friendly.`;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that explains cryptocurrency market movements in simple terms for beginners.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 150,
      temperature: 0.7,
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error generating AI explanation:', error);
    return `${symbol} ${priceChange > 0 ? 'gained' : 'lost'} ${Math.abs(priceChange).toFixed(2)}% today. This could be due to market sentiment, news events, or trading volume changes.`;
  }
};

const getMockMarketData = () => [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 42000,
    priceChange24h: 2.5,
    priceChange7d: -1.2,
    marketCap: 820000000000,
    volume: 25000000000,
    image: 'https://assets.coingecko.com/coins/images/1/thumb/bitcoin.png',
    timestamp: new Date().toISOString()
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    price: 2800,
    priceChange24h: -1.8,
    priceChange7d: 3.4,
    marketCap: 340000000000,
    volume: 15000000000,
    image: 'https://assets.coingecko.com/coins/images/279/thumb/ethereum.png',
    timestamp: new Date().toISOString()
  },
  {
    symbol: 'ADA',
    name: 'Cardano',
    price: 0.45,
    priceChange24h: 5.2,
    priceChange7d: -2.1,
    marketCap: 16000000000,
    volume: 800000000,
    image: 'https://assets.coingecko.com/coins/images/975/thumb/cardano.png',
    timestamp: new Date().toISOString()
  }
];