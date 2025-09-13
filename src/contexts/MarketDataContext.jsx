import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchMarketData, generateAIExplanation } from '../services/api';

const MarketDataContext = createContext();

export const useMarketData = () => {
  const context = useContext(MarketDataContext);
  if (!context) {
    throw new Error('useMarketData must be used within a MarketDataProvider');
  }
  return context;
};

export const MarketDataProvider = ({ children }) => {
  const [marketData, setMarketData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [explanations, setExplanations] = useState({});

  useEffect(() => {
    loadMarketData();
    const interval = setInterval(loadMarketData, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const loadMarketData = async () => {
    try {
      setLoading(true);
      const data = await fetchMarketData();
      setMarketData(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch market data');
      console.error('Market data error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getExplanation = async (symbol, priceChange) => {
    if (explanations[symbol]) {
      return explanations[symbol];
    }

    try {
      const explanation = await generateAIExplanation(symbol, priceChange);
      setExplanations(prev => ({
        ...prev,
        [symbol]: explanation
      }));
      return explanation;
    } catch (err) {
      console.error('Failed to generate explanation:', err);
      return 'Unable to generate explanation at this time.';
    }
  };

  return (
    <MarketDataContext.Provider value={{
      marketData,
      loading,
      error,
      explanations,
      getExplanation,
      refreshData: loadMarketData,
    }}>
      {children}
    </MarketDataContext.Provider>
  );
};