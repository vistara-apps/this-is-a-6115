import React, { useState, useEffect } from 'react';
import { WeatherProvider } from './contexts/WeatherContext';
import { UserProvider } from './contexts/UserContext';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import ActivityPlanner from './components/ActivityPlanner';
import HealthAdvisor from './components/HealthAdvisor';
import Settings from './components/Settings';
import Subscription from './components/Subscription';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <UserProvider>
      <WeatherProvider>
        <AppShell activeTab={activeTab} setActiveTab={setActiveTab}>
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'activities' && <ActivityPlanner />}
          {activeTab === 'health' && <HealthAdvisor />}
          {activeTab === 'settings' && <Settings />}
          {activeTab === 'subscription' && <Subscription />}
        </AppShell>
      </WeatherProvider>
    </UserProvider>
  );
}

export default App;