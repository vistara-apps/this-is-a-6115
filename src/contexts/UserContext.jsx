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
    userId: 'user-123',
    email: 'user@example.com',
    subscriptionTier: 'free', // free, active, wellness
    savedLocations: [
      {
        locationId: 'loc-1',
        name: 'Current Location',
        latitude: 40.7128,
        longitude: -74.0060,
        alertPreferences: {
          rain: true,
          temperature: true,
          wind: false
        }
      }
    ],
    followedActivities: ['cycling', 'running', 'gardening'],
    healthProfile: {
      allergies: ['pollen'],
      skinSensitivity: 'moderate',
      respiratoryIssues: false
    }
  });

  const updateUser = (updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  const addLocation = (location) => {
    setUser(prev => ({
      ...prev,
      savedLocations: [...prev.savedLocations, {
        ...location,
        locationId: `loc-${Date.now()}`,
        alertPreferences: {
          rain: true,
          temperature: true,
          wind: false
        }
      }]
    }));
  };

  const removeLocation = (locationId) => {
    setUser(prev => ({
      ...prev,
      savedLocations: prev.savedLocations.filter(loc => loc.locationId !== locationId)
    }));
  };

  const updateActivity = (activities) => {
    setUser(prev => ({ ...prev, followedActivities: activities }));
  };

  const updateHealthProfile = (profile) => {
    setUser(prev => ({ ...prev, healthProfile: { ...prev.healthProfile, ...profile } }));
  };

  const upgradeSubscription = (tier) => {
    setUser(prev => ({ ...prev, subscriptionTier: tier }));
  };

  return (
    <UserContext.Provider value={{
      user,
      updateUser,
      addLocation,
      removeLocation,
      updateActivity,
      updateHealthProfile,
      upgradeSubscription
    }}>
      {children}
    </UserContext.Provider>
  );
};