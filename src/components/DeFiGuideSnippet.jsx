import React from 'react';
import InfoCard from './InfoCard';
import { BookOpen, Clock, TrendingUp, Lock, Crown } from 'lucide-react';

const DeFiGuideSnippet = ({ guide, variant = 'featured', onClick, isPremium = false }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20';
      case 'intermediate':
        return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/20';
      case 'advanced':
        return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20';
      default:
        return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getStrategyIcon = (strategyType) => {
    switch (strategyType) {
      case 'staking':
        return <TrendingUp className="w-5 h-5" />;
      case 'yield-farming':
        return <BookOpen className="w-5 h-5" />;
      case 'liquidity':
        return <TrendingUp className="w-5 h-5" />;
      case 'security':
        return <Lock className="w-5 h-5" />;
      default:
        return <BookOpen className="w-5 h-5" />;
    }
  };

  if (variant === 'locked') {
    return (
      <InfoCard variant="default" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/10 dark:to-white/5"></div>
        <div className="relative space-y-4 opacity-75">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <h3 className="font-bold dark:text-dark-text-primary text-text-primary">
                {guide.title}
              </h3>
              <div className="flex items-center space-x-2">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(guide.difficulty)}`}>
                  {guide.difficulty}
                </span>
                <span className="text-xs px-2 py-1 rounded-full dark:bg-green-900/20 bg-green-100 text-green-600 dark:text-green-400">
                  {guide.reward}
                </span>
              </div>
            </div>
            <div className="p-2 rounded-full dark:bg-dark-accent/20 bg-accent/20">
              {getStrategyIcon(guide.strategyType)}
            </div>
          </div>

          <p className="text-sm dark:text-dark-text-secondary text-text-secondary">
            {guide.content.split('\n')[0].substring(0, 100)}...
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-xs dark:text-dark-text-secondary text-text-secondary">
              <span className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{guide.estimatedTime}</span>
              </span>
            </div>
          </div>
        </div>
        
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 dark:bg-black/40 backdrop-blur-sm">
          <div className="text-center space-y-3">
            <div className="p-3 rounded-full dark:bg-dark-accent bg-accent text-white mx-auto w-fit">
              <Crown className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <p className="font-semibold dark:text-white text-white">Premium Guide</p>
              <p className="text-sm dark:text-gray-200 text-gray-200">Upgrade to unlock</p>
            </div>
          </div>
        </div>
      </InfoCard>
    );
  }

  return (
    <InfoCard 
      variant="default" 
      hover 
      onClick={onClick}
      className="cursor-pointer"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h3 className="font-bold dark:text-dark-text-primary text-text-primary">
              {guide.title}
            </h3>
            <div className="flex items-center space-x-2">
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(guide.difficulty)}`}>
                {guide.difficulty}
              </span>
              <span className="text-xs px-2 py-1 rounded-full dark:bg-green-900/20 bg-green-100 text-green-600 dark:text-green-400">
                {guide.reward}
              </span>
            </div>
          </div>
          <div className="p-2 rounded-full dark:bg-dark-accent/20 bg-accent/20">
            {getStrategyIcon(guide.strategyType)}
          </div>
        </div>

        <p className="text-sm dark:text-dark-text-secondary text-text-secondary">
          {guide.content.split('\n')[0].substring(0, 120)}...
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-xs dark:text-dark-text-secondary text-text-secondary">
            <span className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{guide.estimatedTime}</span>
            </span>
            <span className="flex items-center space-x-1">
              <BookOpen className="w-3 h-3" />
              <span>{guide.strategyType}</span>
            </span>
          </div>
          <span className="text-xs dark:text-dark-accent text-accent font-medium">
            Read guide →
          </span>
        </div>
      </div>
    </InfoCard>
  );
};

export default DeFiGuideSnippet;