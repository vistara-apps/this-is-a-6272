import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { useMarketData } from '../contexts/MarketDataContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import InfoCard from './InfoCard';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  AlertTriangle,
  Crown,
  Zap
} from 'lucide-react';

const Dashboard = () => {
  const { user, isLoggedIn, upgradeToPremium } = useUser();
  const { marketData, loading } = useMarketData();
  const { createSession } = usePaymentContext();
  const [upgrading, setUpgrading] = useState(false);

  const topGainers = marketData
    .filter(coin => coin.priceChange24h > 0)
    .sort((a, b) => b.priceChange24h - a.priceChange24h)
    .slice(0, 3);

  const topLosers = marketData
    .filter(coin => coin.priceChange24h < 0)
    .sort((a, b) => a.priceChange24h - b.priceChange24h)
    .slice(0, 3);

  const handleUpgrade = async () => {
    try {
      setUpgrading(true);
      await createSession();
      upgradeToPremium();
    } catch (error) {
      console.error('Upgrade failed:', error);
    } finally {
      setUpgrading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 dark:bg-dark-surface bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 dark:bg-dark-surface bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h1 className="heading-1 dark:text-dark-text-primary text-text-primary">
          Welcome to CryptoSynth Insights
        </h1>
        <p className="body-text dark:text-dark-text-secondary text-text-secondary max-w-2xl mx-auto">
          Get AI-powered insights into cryptocurrency markets with beginner-friendly explanations and personalized security recommendations.
        </p>
      </div>

      {/* Premium Upgrade Card */}
      {!user.premiumStatus && (
        <InfoCard variant="detailed" className="border-2 border-dashed dark:border-dark-accent border-accent">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Crown className="w-12 h-12 dark:text-dark-accent text-accent" />
            </div>
            <h3 className="text-xl font-bold dark:text-dark-text-primary text-text-primary">
              Upgrade to Premium
            </h3>
            <p className="dark:text-dark-text-secondary text-text-secondary">
              Get personalized AI trend alerts, detailed market explanations, and advanced security checklists for just $5/month.
            </p>
            <button
              onClick={handleUpgrade}
              disabled={upgrading}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-md dark:bg-dark-accent bg-accent dark:text-dark-bg text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              <Zap className="w-5 h-5" />
              <span>{upgrading ? 'Processing...' : 'Upgrade Now'}</span>
            </button>
          </div>
        </InfoCard>
      )}

      {/* Market Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <InfoCard variant="compact">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm dark:text-dark-text-secondary text-text-secondary">Total Market Cap</p>
              <p className="text-2xl font-bold dark:text-dark-text-primary text-text-primary">
                ${marketData.reduce((sum, coin) => sum + coin.marketCap, 0).toLocaleString()}
              </p>
            </div>
            <DollarSign className="w-8 h-8 dark:text-dark-accent text-accent" />
          </div>
        </InfoCard>

        <InfoCard variant="compact">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm dark:text-dark-text-secondary text-text-secondary">24h Volume</p>
              <p className="text-2xl font-bold dark:text-dark-text-primary text-text-primary">
                ${marketData.reduce((sum, coin) => sum + coin.volume, 0).toLocaleString()}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 dark:text-dark-accent text-accent" />
          </div>
        </InfoCard>

        <InfoCard variant="compact">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm dark:text-dark-text-secondary text-text-secondary">Active Alerts</p>
              <p className="text-2xl font-bold dark:text-dark-text-primary text-text-primary">
                {user.premiumStatus ? '5' : '0'}
              </p>
            </div>
            <AlertTriangle className="w-8 h-8 dark:text-dark-accent text-accent" />
          </div>
        </InfoCard>
      </div>

      {/* Top Gainers & Losers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-xl font-bold dark:text-dark-text-primary text-text-primary flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <span>Top Gainers (24h)</span>
          </h2>
          <div className="space-y-3">
            {topGainers.map((coin) => (
              <InfoCard key={coin.symbol} variant="compact" hover>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                    <div>
                      <p className="font-medium dark:text-dark-text-primary text-text-primary">
                        {coin.symbol}
                      </p>
                      <p className="text-sm dark:text-dark-text-secondary text-text-secondary">
                        {coin.name}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold dark:text-dark-text-primary text-text-primary">
                      ${coin.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-green-500 font-medium">
                      +{coin.priceChange24h.toFixed(2)}%
                    </p>
                  </div>
                </div>
              </InfoCard>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold dark:text-dark-text-primary text-text-primary flex items-center space-x-2">
            <TrendingDown className="w-5 h-5 text-red-500" />
            <span>Top Losers (24h)</span>
          </h2>
          <div className="space-y-3">
            {topLosers.map((coin) => (
              <InfoCard key={coin.symbol} variant="compact" hover>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                    <div>
                      <p className="font-medium dark:text-dark-text-primary text-text-primary">
                        {coin.symbol}
                      </p>
                      <p className="text-sm dark:text-dark-text-secondary text-text-secondary">
                        {coin.name}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold dark:text-dark-text-primary text-text-primary">
                      ${coin.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-red-500 font-medium">
                      {coin.priceChange24h.toFixed(2)}%
                    </p>
                  </div>
                </div>
              </InfoCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;