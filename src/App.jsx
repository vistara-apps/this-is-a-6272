import React, { useState, useEffect } from 'react';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import MarketInsights from './components/MarketInsights';
import SecurityCenter from './components/SecurityCenter';
import DeFiGuides from './components/DeFiGuides';
import { UserProvider } from './contexts/UserContext';
import { MarketDataProvider } from './contexts/MarketDataContext';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'market':
        return <MarketInsights />;
      case 'security':
        return <SecurityCenter />;
      case 'defi':
        return <DeFiGuides />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <UserProvider>
      <MarketDataProvider>
        <div className="min-h-screen dark:bg-dark-bg bg-bg">
          <AppShell activeView={activeView} onViewChange={setActiveView}>
            {renderActiveView()}
          </AppShell>
        </div>
      </MarketDataProvider>
    </UserProvider>
  );
}

export default App;