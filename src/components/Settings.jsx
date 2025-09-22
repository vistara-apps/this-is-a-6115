import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  MapPin, 
  Bell, 
  User, 
  Trash2, 
  Plus,
  Edit,
  Save,
  X
} from 'lucide-react';

const Settings = () => {
  const { user, addLocation, removeLocation, updateUser } = useUser();
  const [showAddLocation, setShowAddLocation] = useState(false);
  const [editingLocation, setEditingLocation] = useState(null);
  const [newLocation, setNewLocation] = useState({
    name: '',
    latitude: '',
    longitude: ''
  });

  const handleAddLocation = () => {
    if (newLocation.name && newLocation.latitude && newLocation.longitude) {
      addLocation({
        name: newLocation.name,
        latitude: parseFloat(newLocation.latitude),
        longitude: parseFloat(newLocation.longitude)
      });
      setNewLocation({ name: '', latitude: '', longitude: '' });
      setShowAddLocation(false);
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setNewLocation({
            name: 'Current Location',
            latitude: position.coords.latitude.toString(),
            longitude: position.coords.longitude.toString()
          });
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const canAddLocation = () => {
    if (user.subscriptionTier === 'free') return user.savedLocations.length < 2;
    if (user.subscriptionTier === 'active') return user.savedLocations.length < 5;
    return true; // wellness tier has unlimited
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Settings</h2>
        <User className="w-6 h-6 text-accent" />
      </div>

      {/* Account Information */}
      <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
        <h3 className="font-semibold text-white mb-4">Account</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-gray-300 text-sm mb-1">Email</label>
            <input
              type="email"
              value={user.email}
              onChange={(e) => updateUser({ email: e.target.value })}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-accent"
            />
          </div>
          
          <div>
            <label className="block text-gray-300 text-sm mb-1">Subscription</label>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                user.subscriptionTier === 'wellness' ? 'bg-purple-500/20 text-purple-400' :
                user.subscriptionTier === 'active' ? 'bg-blue-500/20 text-blue-400' :
                'bg-gray-500/20 text-gray-400'
              }`}>
                {user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1)}
              </span>
              {user.subscriptionTier === 'free' && (
                <button className="text-accent hover:text-accent/80 text-sm">
                  Upgrade →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Saved Locations */}
      <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white">Saved Locations</h3>
          {canAddLocation() && (
            <button
              onClick={() => setShowAddLocation(!showAddLocation)}
              className="text-accent hover:text-accent/80 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          )}
        </div>

        {showAddLocation && (
          <div className="bg-white/5 rounded-lg p-4 mb-4">
            <h4 className="font-medium text-white mb-3">Add New Location</h4>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Location name"
                value={newLocation.name}
                onChange={(e) => setNewLocation({ ...newLocation, name: e.target.value })}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  step="any"
                  placeholder="Latitude"
                  value={newLocation.latitude}
                  onChange={(e) => setNewLocation({ ...newLocation, latitude: e.target.value })}
                  className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent"
                />
                <input
                  type="number"
                  step="any"
                  placeholder="Longitude"
                  value={newLocation.longitude}
                  onChange={(e) => setNewLocation({ ...newLocation, longitude: e.target.value })}
                  className="px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={getCurrentLocation}
                  className="flex-1 px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                >
                  Use Current Location
                </button>
                <button
                  onClick={handleAddLocation}
                  className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/80 transition-colors"
                >
                  Add
                </button>
                <button
                  onClick={() => setShowAddLocation(false)}
                  className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {user.savedLocations.map((location) => (
            <div key={location.locationId} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-white font-medium">{location.name}</p>
                  <p className="text-gray-400 text-sm">
                    {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setEditingLocation(location.locationId)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                {user.savedLocations.length > 1 && (
                  <button
                    onClick={() => removeLocation(location.locationId)}
                    className="text-gray-400 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {!canAddLocation() && (
          <div className="mt-3 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <p className="text-yellow-400 text-sm">
              You've reached the location limit for your subscription tier.
              {user.subscriptionTier === 'free' && ' Upgrade to Active for up to 5 locations.'}
            </p>
          </div>
        )}
      </div>

      {/* Notification Preferences */}
      <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
        <h3 className="font-semibold text-white mb-4 flex items-center">
          <Bell className="w-5 h-5 mr-2" />
          Notifications
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Weather Alerts</p>
              <p className="text-gray-400 text-sm">Severe weather warnings</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Activity Recommendations</p>
              <p className="text-gray-400 text-sm">Optimal times for your activities</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Health Insights</p>
              <p className="text-gray-400 text-sm">Personalized health recommendations</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Data & Privacy */}
      <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
        <h3 className="font-semibold text-white mb-4">Data & Privacy</h3>
        <div className="space-y-3">
          <button className="w-full text-left p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
            <p className="text-white font-medium">Export Data</p>
            <p className="text-gray-400 text-sm">Download your weather and health data</p>
          </button>
          
          <button className="w-full text-left p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
            <p className="text-white font-medium">Privacy Settings</p>
            <p className="text-gray-400 text-sm">Manage data sharing preferences</p>
          </button>
          
          <button className="w-full text-left p-3 bg-red-500/10 rounded-lg hover:bg-red-500/20 transition-colors border border-red-500/20">
            <p className="text-red-400 font-medium">Delete Account</p>
            <p className="text-gray-400 text-sm">Permanently delete your account and data</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;