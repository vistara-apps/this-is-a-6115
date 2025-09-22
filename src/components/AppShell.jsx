import React from 'react';
import { 
  Home, 
  Activity, 
  Heart, 
  Settings, 
  Crown,
  Bell,
  MapPin
} from 'lucide-react';
import NotificationBell from './NotificationBell';

const AppShell = ({ children, activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'activities', icon: Activity, label: 'Activities' },
    { id: 'health', icon: Heart, label: 'Health' },
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'subscription', icon: Crown, label: 'Premium' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
      {/* Header */}
      <header className="bg-surface/80 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-blue-400 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Atmosphere Pulse</h1>
              <p className="text-xs text-gray-300">Hyper-personalized weather</p>
            </div>
          </div>
          <NotificationBell />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            {navItems.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex flex-col items-center space-y-1 py-2 px-3 rounded-lg transition-all duration-200 ${
                  activeTab === id
                    ? 'bg-accent/20 text-accent'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Bottom padding to account for fixed nav */}
      <div className="h-20"></div>
    </div>
  );
};

export default AppShell;