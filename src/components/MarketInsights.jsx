import React, { useState } from 'react';
import { useMarketData } from '../contexts/MarketDataContext';
import { useUser } from '../contexts/UserContext';
import InfoCard from './InfoCard';
import ExplanationBox from './ExplanationBox';
import { TrendingUp, TrendingDown, Zap, Lock } from 'lucide-react';

const MarketInsights = () => {
  const { marketData, loading, getExplanation } = useMarketData();
  const { user } = useUser();
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [explanation, setExplanation] = useState('');
  const [loadingExplanation, setLoadingExplanation] = useState(false);

  const handleCoinClick = async (coin) => {
    setSelectedCoin(coin);
    setLoadingExplanation(true);
    
    try {
      const aiExplanation = await getExplanation(coin.symbol, coin.priceChange24h);
      setExplanation(aiExplanation);
    } catch (error) {
      setExplanation('Unable to generate explanation at this time.');
    } finally {
      setLoadingExplanation(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 dark:bg-dark-surface bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-40 dark:bg-dark-surface bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center space-y-4">
        <h1 className="heading-1 dark:text-dark-text-primary text-text-primary">
          Market Insights
        </h1>
        <p className="body-text dark:text-dark-text-secondary text-text-secondary max-w-2xl mx-auto">
          Click on any cryptocurrency to get AI-powered explanations of recent price movements.
        </p>
      </div>

      {selectedCoin && (
        <ExplanationBox 
          coin={selectedCoin}
          explanation={explanation}
          loading={loadingExplanation}
          isPremium={user.premiumStatus}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {marketData.map((coin) => (
          <InfoCard 
            key={coin.symbol} 
            variant="default" 
            hover
            onClick={() => handleCoinClick(coin)}
            className="cursor-pointer"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img src={coin.image} alt={coin.name} className="w-10 h-10 rounded-full" />
                  <div>
                    <h3 className="font-bold dark:text-dark-text-primary text-text-primary">
                      {coin.symbol}
                    </h3>
                    <p className="text-sm dark:text-dark-text-secondary text-text-secondary">
                      {coin.name}
                    </p>
                  </div>
                </div>
                <div className={`p-2 rounded-full ${
                  coin.priceChange24h > 0 
                    ? 'bg-green-100 dark:bg-green-900/20' 
                    : 'bg-red-100 dark:bg-red-900/20'
                }`}>
                  {coin.priceChange24h > 0 ? (
                    <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-600 dark:text-red-400" />
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm dark:text-dark-text-secondary text-text-secondary">Price</span>
                  <span className="font-bold dark:text-dark-text-primary text-text-primary">
                    ${coin.price.toLocaleString()}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm dark:text-dark-text-secondary text-text-secondary">24h Change</span>
                  <span className={`font-medium ${
                    coin.priceChange24h > 0 
                      ? 'text-green-600 dark:text-green-400' 
                      : 'text-red-600 dark:text-red-400'
                  }`}>
                    {coin.priceChange24h > 0 ? '+' : ''}{coin.priceChange24h.toFixed(2)}%
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm dark:text-dark-text-secondary text-text-secondary">Market Cap</span>
                  <span className="text-sm dark:text-dark-text-primary text-text-primary">
                    ${(coin.marketCap / 1e9).toFixed(1)}B
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t dark:border-dark-surface-2 border-gray-200">
                <div className="flex items-center justify-center space-x-2 text-sm dark:text-dark-accent text-accent">
                  <Zap className="w-4 h-4" />
                  <span>Click for AI explanation</span>
                </div>
              </div>
            </div>
          </InfoCard>
        ))}
      </div>
    </div>
  );
};

export default MarketInsights;