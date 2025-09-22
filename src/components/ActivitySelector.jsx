import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { useWeather } from '../contexts/WeatherContext';
import { 
  Bike, 
  Heart, 
  Flower,
  Play,
  CheckCircle,
  AlertTriangle,
  Info
} from 'lucide-react';

const activityIcons = {
  cycling: Bike,
  running: Heart,
  gardening: Flower
};

const ActivitySelector = ({ variant = 'multi-select' }) => {
  const { user, updateActivity } = useUser();
  const { weatherData, airQuality, getActivityRecommendation } = useWeather();
  const [selectedActivities, setSelectedActivities] = useState(user.followedActivities);

  const availableActivities = [
    { id: 'cycling', name: 'Cycling', description: 'Road and trail cycling' },
    { id: 'running', name: 'Running', description: 'Jogging and marathon training' },
    { id: 'gardening', name: 'Gardening', description: 'Outdoor plant care' },
    { id: 'hiking', name: 'Hiking', description: 'Trail walking and hiking' },
    { id: 'photography', name: 'Photography', description: 'Outdoor photo sessions' },
    { id: 'fishing', name: 'Fishing', description: 'Lake and river fishing' }
  ];

  const toggleActivity = (activityId) => {
    const updated = selectedActivities.includes(activityId)
      ? selectedActivities.filter(id => id !== activityId)
      : [...selectedActivities, activityId];
    
    setSelectedActivities(updated);
    updateActivity(updated);
  };

  if (variant === 'quick') {
    if (!weatherData || !airQuality) return null;

    return (
      <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
        <h3 className="font-semibold text-white mb-4 flex items-center">
          <Play className="w-5 h-5 mr-2" />
          Activity Recommendations
        </h3>
        
        <div className="space-y-3">
          {user.followedActivities.slice(0, 3).map((activityId) => {
            const activity = availableActivities.find(a => a.id === activityId);
            const recommendation = getActivityRecommendation(activityId, weatherData, airQuality);
            const Icon = activityIcons[activityId] || Play;
            
            if (!activity || !recommendation) return null;

            return (
              <div key={activityId} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon className="w-5 h-5 text-accent" />
                  <span className="text-white font-medium">{activity.name}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  {recommendation.ideal ? (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  )}
                  <span className={`text-sm ${
                    recommendation.ideal ? 'text-green-400' : 'text-yellow-400'
                  }`}>
                    {recommendation.ideal ? 'Ideal' : 'Caution'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-white">Select Your Activities</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {availableActivities.map((activity) => {
          const isSelected = selectedActivities.includes(activity.id);
          const Icon = activityIcons[activity.id] || Play;
          
          return (
            <button
              key={activity.id}
              onClick={() => toggleActivity(activity.id)}
              className={`text-left p-4 rounded-lg border transition-all duration-200 ${
                isSelected
                  ? 'bg-accent/20 border-accent text-accent'
                  : 'bg-surface/50 border-white/10 text-gray-300 hover:border-white/20 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className="w-6 h-6" />
                <div>
                  <h4 className="font-medium">{activity.name}</h4>
                  <p className="text-sm opacity-70">{activity.description}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {selectedActivities.length === 0 && (
        <div className="text-center py-6 text-gray-400">
          <Info className="w-8 h-8 mx-auto mb-2" />
          <p>Select activities to get personalized recommendations</p>
        </div>
      )}
    </div>
  );
};

export default ActivitySelector;