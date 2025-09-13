import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import InfoCard from './InfoCard';
import SecurityTip from './SecurityTip';
import { Shield, CheckCircle, AlertTriangle, Lock, Crown } from 'lucide-react';

const SecurityCenter = () => {
  const { user } = useUser();
  const [checklist, setChecklist] = useState([]);
  const [completedItems, setCompletedItems] = useState(new Set());

  useEffect(() => {
    generateSecurityChecklist();
  }, [user.declaredActivities, user.premiumStatus]);

  const generateSecurityChecklist = () => {
    const baseItems = [
      {
        id: 'wallet-backup',
        title: 'Backup Your Wallet',
        description: 'Write down your seed phrase and store it securely offline.',
        priority: 'high',
        category: 'wallet'
      },
      {
        id: 'two-factor',
        title: 'Enable Two-Factor Authentication',
        description: 'Add 2FA to all cryptocurrency exchange accounts.',
        priority: 'high',
        category: 'account'
      },
      {
        id: 'cold-storage',
        title: 'Use Cold Storage',
        description: 'Store large amounts in hardware wallets offline.',
        priority: 'medium',
        category: 'storage'
      }
    ];

    const tradingItems = user.declaredActivities.includes('trading') ? [
      {
        id: 'exchange-security',
        title: 'Verify Exchange Security',
        description: 'Only use reputable exchanges with strong security records.',
        priority: 'high',
        category: 'trading'
      },
      {
        id: 'withdrawal-limits',
        title: 'Set Withdrawal Limits',
        description: 'Configure daily withdrawal limits on exchanges.',
        priority: 'medium',
        category: 'trading'
      }
    ] : [];

    const stakingItems = user.declaredActivities.includes('staking') ? [
      {
        id: 'validator-research',
        title: 'Research Validators',
        description: 'Choose reputable validators with good performance history.',
        priority: 'medium',
        category: 'staking'
      }
    ] : [];

    const premiumItems = user.premiumStatus ? [
      {
        id: 'security-audit',
        title: 'Regular Security Audit',
        description: 'Review all accounts and update security settings monthly.',
        priority: 'medium',
        category: 'audit'
      },
      {
        id: 'phishing-protection',
        title: 'Advanced Phishing Protection',
        description: 'Use browser extensions and email filters for crypto phishing.',
        priority: 'high',
        category: 'protection'
      }
    ] : [];

    setChecklist([...baseItems, ...tradingItems, ...stakingItems, ...premiumItems]);
  };

  const toggleCompletion = (itemId) => {
    const newCompleted = new Set(completedItems);
    if (newCompleted.has(itemId)) {
      newCompleted.delete(itemId);
    } else {
      newCompleted.add(itemId);
    }
    setCompletedItems(newCompleted);
  };

  const completionRate = checklist.length > 0 
    ? Math.round((completedItems.size / checklist.length) * 100)
    : 0;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 dark:text-red-400';
      case 'medium': return 'text-yellow-600 dark:text-yellow-400';
      case 'low': return 'text-green-600 dark:text-green-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center space-y-4">
        <h1 className="heading-1 dark:text-dark-text-primary text-text-primary">
          Security Center
        </h1>
        <p className="body-text dark:text-dark-text-secondary text-text-secondary max-w-2xl mx-auto">
          Personalized security recommendations based on your crypto activities to keep your assets safe.
        </p>
      </div>

      {/* Security Score */}
      <InfoCard variant="detailed" className="text-center">
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="relative w-24 h-24">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="dark:text-dark-surface-2 text-gray-200"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - completionRate / 100)}`}
                  className="dark:text-dark-accent text-accent transition-all duration-500"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold dark:text-dark-text-primary text-text-primary">
                  {completionRate}%
                </span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold dark:text-dark-text-primary text-text-primary">
              Security Score
            </h3>
            <p className="dark:text-dark-text-secondary text-text-secondary">
              {completedItems.size} of {checklist.length} security measures completed
            </p>
          </div>
        </div>
      </InfoCard>

      {/* Premium Upgrade */}
      {!user.premiumStatus && (
        <InfoCard variant="compact" className="border-2 border-dashed dark:border-dark-accent border-accent">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Crown className="w-6 h-6 dark:text-dark-accent text-accent" />
              <div>
                <h3 className="font-semibold dark:text-dark-text-primary text-text-primary">
                  Premium Security Features
                </h3>
                <p className="text-sm dark:text-dark-text-secondary text-text-secondary">
                  Get advanced security audits and protection tips
                </p>
              </div>
            </div>
            <button className="px-4 py-2 rounded-md dark:bg-dark-accent bg-accent dark:text-dark-bg text-white font-medium hover:opacity-90 transition-opacity">
              Upgrade
            </button>
          </div>
        </InfoCard>
      )}

      {/* Security Checklist */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold dark:text-dark-text-primary text-text-primary">
          Your Personalized Security Checklist
        </h2>
        
        <div className="space-y-3">
          {checklist.map((item) => (
            <SecurityTip
              key={item.id}
              item={item}
              isCompleted={completedItems.has(item.id)}
              onToggle={() => toggleCompletion(item.id)}
              variant={completedItems.has(item.id) ? 'completed' : 'actionable'}
            />
          ))}
        </div>
      </div>

      {/* Security Tips */}
      <InfoCard variant="default">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 dark:text-dark-accent text-accent" />
            <h3 className="font-semibold dark:text-dark-text-primary text-text-primary">
              General Security Reminders
            </h3>
          </div>
          <ul className="space-y-2 dark:text-dark-text-secondary text-text-secondary">
            <li>• Never share your private keys or seed phrases with anyone</li>
            <li>• Always verify website URLs before entering credentials</li>
            <li>• Use unique passwords for all crypto-related accounts</li>
            <li>• Keep your wallet software and browser updated</li>
            <li>• Be cautious of phishing emails and fake social media accounts</li>
          </ul>
        </div>
      </InfoCard>
    </div>
  );
};

export default SecurityCenter;