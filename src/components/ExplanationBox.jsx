import React from 'react';
import InfoCard from './InfoCard';
import { Brain, TrendingUp, TrendingDown, Lock, Zap } from 'lucide-react';

const ExplanationBox = ({ coin, explanation, loading, isPremium }) => {
  return (
    <InfoCard variant="detailed" className="border-2 dark:border-dark-accent border-accent">
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-full dark:bg-dark-accent/20 bg-accent/20">
            <Brain className="w-6 h-6 dark:text-dark-accent text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-bold dark:text-dark-text-primary text-text-primary">
              AI Market Analysis
            </h3>
            <p className="text-sm dark:text-dark-text-secondary text-text-secondary">
              {coin.name} ({coin.symbol})
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4 p-4 rounded-md dark:bg-dark-surface-2 bg-gray-50">
          <img src={coin.image} alt={coin.name} className="w-12 h-12 rounded-full" />
          <div className="flex-1">
            <p className="font-bold dark:text-dark-text-primary text-text-primary">
              ${coin.price.toLocaleString()}
            </p>
            <div className="flex items-center space-x-2">
              {coin.priceChange24h > 0 ? (
                <TrendingUp className="w-4 h-4 text-green-500" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-500" />
              )}
              <span className={`text-sm font-medium ${
                coin.priceChange24h > 0 
                  ? 'text-green-600 dark:text-green-400' 
                  : 'text-red-600 dark:text-red-400'
              }`}>
                {coin.priceChange24h > 0 ? '+' : ''}{coin.priceChange24h.toFixed(2)}% (24h)
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold dark:text-dark-text-primary text-text-primary">
            Why did this happen?
          </h4>
          
          {loading ? (
            <div className="animate-pulse space-y-2">
              <div className="h-4 dark:bg-dark-surface bg-gray-200 rounded w-full"></div>
              <div className="h-4 dark:bg-dark-surface bg-gray-200 rounded w-4/5"></div>
              <div className="h-4 dark:bg-dark-surface bg-gray-200 rounded w-3/5"></div>
            </div>
          ) : (
            <div className="dark:text-dark-text-secondary text-text-secondary">
              {isPremium ? (
                <p className="leading-relaxed">{explanation}</p>
              ) : (
                <div className="space-y-3">
                  <p className="leading-relaxed">
                    {explanation.split(' ').slice(0, 20).join(' ')}...
                  </p>
                  <div className="flex items-center space-x-2 p-3 rounded-md dark:bg-dark-surface-2 bg-gray-50 border border-dashed dark:border-dark-accent border-accent">
                    <Lock className="w-5 h-5 dark:text-dark-accent text-accent" />
                    <span className="text-sm dark:text-dark-text-secondary text-text-secondary">
                      Upgrade to Premium for detailed explanations
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {isPremium && !loading && (
          <div className="flex items-center space-x-2 text-sm dark:text-dark-accent text-accent">
            <Zap className="w-4 h-4" />
            <span>Premium AI Analysis</span>
          </div>
        )}
      </div>
    </InfoCard>
  );
};

export default ExplanationBox;