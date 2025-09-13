import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: null,
    email: null,
    premiumStatus: false,
    preferredAlerts: ['BTC', 'ETH'],
    declaredActivities: ['trading'],
    notificationPreferences: {
      email: true,
      inApp: true,
    },
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = (email) => {
    setUser(prev => ({
      ...prev,
      userId: Date.now().toString(),
      email: email,
    }));
    setIsLoggedIn(true);
  };

  const logout = () => {
    setUser({
      userId: null,
      email: null,
      premiumStatus: false,
      preferredAlerts: ['BTC', 'ETH'],
      declaredActivities: ['trading'],
      notificationPreferences: {
        email: true,
        inApp: true,
      },
    });
    setIsLoggedIn(false);
  };

  const upgradeToPremium = () => {
    setUser(prev => ({ ...prev, premiumStatus: true }));
  };

  const updatePreferences = (updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  return (
    <UserContext.Provider value={{
      user,
      isLoggedIn,
      login,
      logout,
      upgradeToPremium,
      updatePreferences,
    }}>
      {children}
    </UserContext.Provider>
  );
};