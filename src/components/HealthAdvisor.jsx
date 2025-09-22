import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { useWeather } from '../contexts/WeatherContext';
import { 
  Heart, 
  Leaf, 
  Sun, 
  Wind, 
  AlertTriangle, 
  CheckCircle,
  Shield,
  Info,
  Plus,
  X
} from 'lucide-react';

const HealthAdvisor = () => {
  const { user, updateHealthProfile } = useUser();
  const { weatherData, airQuality } = useWeather();
  const [showAddCondition, setShowAddCondition] = useState(false);
  const [newAllergy, setNewAllergy] = useState('');

  const healthConditions = [
    { id: 'allergies', name: 'Allergies', icon: Leaf, triggers: ['pollen', 'dust', 'mold'] },
    { id: 'asthma', name: 'Asthma', icon: Wind, triggers: ['air_quality', 'humidity', 'temperature'] },
    { id: 'skin_sensitivity', name: 'Skin Sensitivity', icon: Sun, triggers: ['uv', 'humidity', 'temperature'] },
    { id: 'arthritis', name: 'Arthritis', icon: Heart, triggers: ['pressure', 'humidity', 'temperature'] }
  ];

  const getHealthRecommendations = () => {
    if (!weatherData || !airQuality) return [];

    const recommendations = [];
    const { current } = weatherData;

    // Allergy recommendations
    if (user.healthProfile.allergies?.includes('pollen')) {
      if (airQuality.pollen?.tree === 'high' || airQuality.pollen?.grass === 'high') {
        recommendations.push({
          type: 'warning',
          condition: 'Allergies',
          message: 'High pollen levels detected. Consider taking antihistamines and limiting outdoor time.',
          icon: AlertTriangle,
          color: 'text-yellow-400'
        });
      }
    }

    // Skin sensitivity recommendations
    if (user.healthProfile.skinSensitivity === 'high' || user.healthProfile.skinSensitivity === 'moderate') {
      if (current.uv_index > 6) {
        recommendations.push({
          type: 'warning',
          condition: 'Skin Protection',
          message: 'High UV index. Use SPF 30+ sunscreen and protective clothing.',
          icon: Sun,
          color: 'text-orange-400'
        });
      }
    }

    // Air quality recommendations
    if (airQuality.aqi > 100) {
      recommendations.push({
        type: 'warning',
        condition: 'Air Quality',
        message: 'Moderate air pollution. Sensitive individuals should limit outdoor activities.',
        icon: Wind,
        color: 'text-red-400'
      });
    }

    // General wellness recommendations
    if (current.temp < 40) {
      recommendations.push({
        type: 'info',
        condition: 'Cold Weather',
        message: 'Dress warmly and protect exposed skin to prevent frostbite.',
        icon: Shield,
        color: 'text-blue-400'
      });
    }

    if (recommendations.length === 0) {
      recommendations.push({
        type: 'success',
        condition: 'All Clear',
        message: 'Current conditions look good for your health profile!',
        icon: CheckCircle,
        color: 'text-green-400'
      });
    }

    return recommendations;
  };

  const addAllergy = () => {
    if (newAllergy.trim()) {
      const updatedAllergies = [...(user.healthProfile.allergies || []), newAllergy.trim()];
      updateHealthProfile({ allergies: updatedAllergies });
      setNewAllergy('');
      setShowAddCondition(false);
    }
  };

  const removeAllergy = (allergy) => {
    const updatedAllergies = user.healthProfile.allergies?.filter(a => a !== allergy) || [];
    updateHealthProfile({ allergies: updatedAllergies });
  };

  const recommendations = getHealthRecommendations();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Health & Wellness</h2>
        <Heart className="w-6 h-6 text-accent" />
      </div>

      {/* Current Health Recommendations */}
      <div className="space-y-3">
        <h3 className="font-semibold text-white">Current Recommendations</h3>
        {recommendations.map((rec, index) => {
          const Icon = rec.icon;
          return (
            <div key={index} className={`p-4 rounded-lg border ${
              rec.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/20' :
              rec.type === 'success' ? 'bg-green-500/10 border-green-500/20' :
              'bg-blue-500/10 border-blue-500/20'
            }`}>
              <div className="flex items-start space-x-3">
                <Icon className={`w-5 h-5 mt-0.5 ${rec.color}`} />
                <div>
                  <h4 className={`font-medium ${rec.color}`}>{rec.condition}</h4>
                  <p className="text-gray-300 text-sm mt-1">{rec.message}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Health Profile */}
      <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
        <h3 className="font-semibold text-white mb-4">Your Health Profile</h3>
        
        {/* Allergies */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-gray-300">Allergies</h4>
            <button
              onClick={() => setShowAddCondition(!showAddCondition)}
              className="text-accent hover:text-accent/80 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          
          {showAddCondition && (
            <div className="flex space-x-2">
              <input
                type="text"
                value={newAllergy}
                onChange={(e) => setNewAllergy(e.target.value)}
                placeholder="Enter allergy (e.g., pollen, dust)"
                className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent"
                onKeyPress={(e) => e.key === 'Enter' && addAllergy()}
              />
              <button
                onClick={addAllergy}
                className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/80 transition-colors"
              >
                Add
              </button>
            </div>
          )}
          
          <div className="flex flex-wrap gap-2">
            {user.healthProfile.allergies?.map((allergy) => (
              <div key={allergy} className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full">
                <span className="text-white text-sm">{allergy}</span>
                <button
                  onClick={() => removeAllergy(allergy)}
                  className="text-gray-400 hover:text-red-400 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )) || (
              <p className="text-gray-400 text-sm">No allergies added</p>
            )}
          </div>
        </div>

        {/* Skin Sensitivity */}
        <div className="mt-6">
          <h4 className="font-medium text-gray-300 mb-3">Skin Sensitivity</h4>
          <div className="flex space-x-2">
            {['low', 'moderate', 'high'].map((level) => (
              <button
                key={level}
                onClick={() => updateHealthProfile({ skinSensitivity: level })}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  user.healthProfile.skinSensitivity === level
                    ? 'bg-accent text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Respiratory Issues */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-gray-300">Respiratory Sensitivity</h4>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={user.healthProfile.respiratoryIssues || false}
                onChange={(e) => updateHealthProfile({ respiratoryIssues: e.target.checked })}
                className="rounded border-gray-300"
              />
              <span className="text-white text-sm">Sensitive to air quality</span>
            </label>
          </div>
        </div>
      </div>

      {/* Environmental Data */}
      {airQuality && (
        <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
          <h3 className="font-semibold text-white mb-4">Environmental Conditions</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-gray-300">Air Quality</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">AQI</span>
                  <span className={`font-medium ${
                    airQuality.aqi <= 50 ? 'text-green-400' :
                    airQuality.aqi <= 100 ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {airQuality.aqi}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">PM2.5</span>
                  <span className="text-white">{airQuality.pm25} μg/m³</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">PM10</span>
                  <span className="text-white">{airQuality.pm10} μg/m³</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium text-gray-300">Pollen Levels</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Tree Pollen</span>
                  <span className={`font-medium ${
                    airQuality.pollen?.tree === 'high' ? 'text-red-400' :
                    airQuality.pollen?.tree === 'moderate' ? 'text-yellow-400' :
                    'text-green-400'
                  }`}>
                    {airQuality.pollen?.tree || 'Low'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Grass Pollen</span>
                  <span className={`font-medium ${
                    airQuality.pollen?.grass === 'high' ? 'text-red-400' :
                    airQuality.pollen?.grass === 'moderate' ? 'text-yellow-400' :
                    'text-green-400'
                  }`}>
                    {airQuality.pollen?.grass || 'Low'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Weed Pollen</span>
                  <span className={`font-medium ${
                    airQuality.pollen?.weed === 'high' ? 'text-red-400' :
                    airQuality.pollen?.weed === 'moderate' ? 'text-yellow-400' :
                    'text-green-400'
                  }`}>
                    {airQuality.pollen?.weed || 'High'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subscription Upgrade Prompt */}
      {user.subscriptionTier === 'free' && (
        <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-start space-x-3">
            <Info className="w-5 h-5 text-purple-400 mt-0.5" />
            <div>
              <h4 className="font-medium text-purple-400">Unlock Advanced Health Insights</h4>
              <p className="text-gray-300 text-sm mt-1">
                Upgrade to Wellness tier for personalized health reports, medication reminders, and detailed environmental impact analysis.
              </p>
              <button className="mt-3 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-sm">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthAdvisor;