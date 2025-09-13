import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { 
  TrendingUp, 
  Shield, 
  BookOpen, 
  Home, 
  Menu, 
  X,
  Zap
} from 'lucide-react';

const AppShell = ({ children, activeView, onViewChange }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'market', label: 'Market Insights', icon: TrendingUp },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'defi', label: 'DeFi Guides', icon: BookOpen },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="min-h-screen dark:bg-dark-bg bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b dark:border-dark-surface-2 border-gray-200 dark:bg-dark-surface bg-surface backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-md bg-gradient-to-br from-dark-accent to-accent flex items-center justify-center">
                  <Zap className="w-5 h-5 text-dark-bg" />
                </div>
                <span className="font-bold text-lg dark:text-dark-text-primary text-text-primary">
                  CryptoSynth
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeView === item.id
                        ? 'dark:bg-dark-accent bg-accent dark:text-dark-bg text-white'
                        : 'dark:text-dark-text-secondary text-text-secondary hover:dark:text-dark-text-primary hover:text-text-primary hover:dark:bg-dark-surface-2 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden lg:inline">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center space-x-4">
              <ConnectButton />
              
              {/* Mobile menu button */}
              <button
                onClick={toggleMobileMenu}
                className="md:hidden p-2 rounded-md dark:text-dark-text-primary text-text-primary hover:dark:bg-dark-surface-2 hover:bg-gray-100"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-b dark:border-dark-surface-2 border-gray-200 dark:bg-dark-surface bg-surface">
          <div className="px-6 py-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onViewChange(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center space-x-3 w-full px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    activeView === item.id
                      ? 'dark:bg-dark-accent bg-accent dark:text-dark-bg text-white'
                      : 'dark:text-dark-text-secondary text-text-secondary hover:dark:text-dark-text-primary hover:text-text-primary hover:dark:bg-dark-surface-2 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
};

export default AppShell;