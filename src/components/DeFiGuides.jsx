import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import InfoCard from './InfoCard';
import DeFiGuideSnippet from './DeFiGuideSnippet';
import { BookOpen, Star, TrendingUp, Lock, Crown } from 'lucide-react';

const DeFiGuides = () => {
  const { user } = useUser();
  const [selectedGuide, setSelectedGuide] = useState(null);

  const guides = [
    {
      id: 'staking-basics',
      title: 'Staking for Beginners',
      content: `Staking is like earning interest on your crypto. When you stake coins, you're helping secure the network and earning rewards in return.

**How it works:**
1. Choose a stakeable cryptocurrency (like ETH, ADA, or DOT)
2. Lock your coins in a staking protocol
3. Earn rewards (typically 4-12% annually)
4. Your coins help validate transactions

**Getting started:**
• Start with major platforms like Coinbase or Kraken
• Begin with small amounts to learn
• Understand lock-up periods
• Research validator performance

**Risks to consider:**
• Your coins may be locked for weeks/months
• Slashing risk if validators misbehave
• Market price changes while staked`,
      strategyType: 'staking',
      difficulty: 'beginner',
      estimatedTime: '5 min read',
      reward: '4-12% APY',
      isPremium: false
    },
    {
      id: 'yield-farming',
      title: 'Yield Farming Strategies',
      content: `Yield farming involves providing liquidity to decentralized protocols to earn higher returns than traditional staking.

**Basic concept:**
• Provide tokens to liquidity pools
• Earn trading fees + token rewards
• Higher returns but more complexity

**Popular platforms:**
• Uniswap (Ethereum)
• PancakeSwap (BSC)
• SushiSwap (Multi-chain)

**Advanced strategies:**
• Impermanent loss protection
• Auto-compounding vaults
• Cross-chain yield farming
• Leverage strategies

**Risk management:**
• Start with blue-chip token pairs
• Understand impermanent loss
• Monitor smart contract risks
• Don't invest more than you can lose`,
      strategyType: 'yield-farming',
      difficulty: 'intermediate',
      estimatedTime: '8 min read',
      reward: '10-50% APY',
      isPremium: true
    },
    {
      id: 'liquidity-pools',
      title: 'Liquidity Pool Participation',
      content: `Liquidity pools are the foundation of decentralized exchanges. Learn how to participate and earn fees.

**What are liquidity pools:**
• Pairs of tokens locked in smart contracts
• Enable decentralized trading
• Liquidity providers earn trading fees

**How to participate:**
1. Choose a token pair (e.g., ETH/USDC)
2. Deposit equal values of both tokens
3. Receive LP tokens representing your share
4. Earn fees from all trades in that pool

**Fee earnings:**
• Typical fees: 0.25-1% per trade
• Higher volume = more fees
• Some pools offer additional token rewards`,
      strategyType: 'liquidity',
      difficulty: 'intermediate',
      estimatedTime: '6 min read',
      reward: '5-25% APY',
      isPremium: false
    },
    {
      id: 'defi-safety',
      title: 'DeFi Security Best Practices',
      content: `DeFi offers great opportunities but requires careful security practices to protect your funds.

**Smart contract risks:**
• Audit reports are crucial
• Avoid newly launched protocols
• Check TVL (Total Value Locked) as stability indicator

**Common DeFi scams:**
• Rug pulls (developers drain funds)
• Flash loan attacks
• Fake token airdrops
• Phishing websites

**Protection strategies:**
• Use hardware wallets
• Never approve unlimited token spending
• Research team backgrounds
• Start with small amounts
• Use established protocols first`,
      strategyType: 'security',
      difficulty: 'beginner',
      estimatedTime: '7 min read',
      reward: 'Risk reduction',
      isPremium: true
    }
  ];

  const featuredGuides = guides.filter(guide => !guide.isPremium || user.premiumStatus);
  const premiumGuides = guides.filter(guide => guide.isPremium && !user.premiumStatus);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center space-y-4">
        <h1 className="heading-1 dark:text-dark-text-primary text-text-primary">
          DeFi Strategy Guides
        </h1>
        <p className="body-text dark:text-dark-text-secondary text-text-secondary max-w-2xl mx-auto">
          Learn proven DeFi strategies with bite-sized, beginner-friendly guides to maximize your crypto earnings.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <InfoCard variant="compact" className="text-center">
          <div className="space-y-2">
            <BookOpen className="w-6 h-6 dark:text-dark-accent text-accent mx-auto" />
            <p className="text-2xl font-bold dark:text-dark-text-primary text-text-primary">
              {featuredGuides.length}
            </p>
            <p className="text-sm dark:text-dark-text-secondary text-text-secondary">
              Available Guides
            </p>
          </div>
        </InfoCard>

        <InfoCard variant="compact" className="text-center">
          <div className="space-y-2">
            <Star className="w-6 h-6 dark:text-dark-accent text-accent mx-auto" />
            <p className="text-2xl font-bold dark:text-dark-text-primary text-text-primary">
              4.8
            </p>
            <p className="text-sm dark:text-dark-text-secondary text-text-secondary">
              Avg Rating
            </p>
          </div>
        </InfoCard>

        <InfoCard variant="compact" className="text-center">
          <div className="space-y-2">
            <TrendingUp className="w-6 h-6 dark:text-dark-accent text-accent mx-auto" />
            <p className="text-2xl font-bold dark:text-dark-text-primary text-text-primary">
              15%
            </p>
            <p className="text-sm dark:text-dark-text-secondary text-text-secondary">
              Avg Returns
            </p>
          </div>
        </InfoCard>

        <InfoCard variant="compact" className="text-center">
          <div className="space-y-2">
            <BookOpen className="w-6 h-6 dark:text-dark-accent text-accent mx-auto" />
            <p className="text-2xl font-bold dark:text-dark-text-primary text-text-primary">
              5min
            </p>
            <p className="text-sm dark:text-dark-text-secondary text-text-secondary">
              Avg Read Time
            </p>
          </div>
        </InfoCard>
      </div>

      {/* Selected Guide Detail */}
      {selectedGuide && (
        <InfoCard variant="detailed" className="border-2 dark:border-dark-accent border-accent">
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold dark:text-dark-text-primary text-text-primary">
                  {selectedGuide.title}
                </h2>
                <div className="flex items-center space-x-4 text-sm dark:text-dark-text-secondary text-text-secondary">
                  <span className="flex items-center space-x-1">
                    <BookOpen className="w-4 h-4" />
                    <span>{selectedGuide.estimatedTime}</span>
                  </span>
                  <span className="px-2 py-1 rounded-full dark:bg-dark-surface-2 bg-gray-100">
                    {selectedGuide.difficulty}
                  </span>
                  <span className="px-2 py-1 rounded-full dark:bg-green-900/20 bg-green-100 text-green-600 dark:text-green-400">
                    {selectedGuide.reward}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedGuide(null)}
                className="text-sm dark:text-dark-accent text-accent hover:underline"
              >
                Close
              </button>
            </div>
            
            <div className="prose dark:prose-invert max-w-none">
              <div className="whitespace-pre-line dark:text-dark-text-secondary text-text-secondary">
                {selectedGuide.content}
              </div>
            </div>
          </div>
        </InfoCard>
      )}

      {/* Available Guides */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold dark:text-dark-text-primary text-text-primary">
          Available Guides
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredGuides.map((guide) => (
            <DeFiGuideSnippet
              key={guide.id}
              guide={guide}
              variant="featured"
              onClick={() => setSelectedGuide(guide)}
            />
          ))}
        </div>
      </div>

      {/* Premium Guides */}
      {premiumGuides.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold dark:text-dark-text-primary text-text-primary">
              Premium Guides
            </h2>
            <div className="flex items-center space-x-2">
              <Crown className="w-5 h-5 dark:text-dark-accent text-accent" />
              <span className="text-sm dark:text-dark-accent text-accent">Premium Only</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {premiumGuides.map((guide) => (
              <DeFiGuideSnippet
                key={guide.id}
                guide={guide}
                variant="locked"
                isPremium={true}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DeFiGuides;