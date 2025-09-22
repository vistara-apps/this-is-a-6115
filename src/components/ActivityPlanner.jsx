import React, { useState } from 'react';
import { useWeather } from '../contexts/WeatherContext';
import { useUser } from '../contexts/UserContext';
import ActivitySelector from './ActivitySelector';
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  TrendingUp,
  Thermometer,
  Wind,
  Sun
} from 'lucide-react';

const ActivityPlanner = () => {
  const { forecast, weatherData, airQuality, getActivityRecommendation } = useWeather();
  const { user } = useUser();
  const [selectedActivity, setSelectedActivity] = useState(user.followedActivities[0] || '');

  const getRecommendationScore = (activity, hourData) => {
    // Mock scoring logic
    const temp = hourData.temp;
    const wind = hourData.wind_speed;
    const precipitation = hourData.precipitation;

    let score = 100;
    
    if (activity === 'cycling') {
      if (temp < 40 || temp > 85) score -= 30;
      if (wind > 15) score -= 20;
      if (precipitation > 20) score -= 50;
    } else if (activity === 'running') {
      if (temp < 35 || temp > 80) score -= 25;
      if (precipitation > 30) score -= 40;
    } else if (activity === 'gardening') {
      if (temp < 45 || temp > 90) score -= 20;
      if (wind > 20) score -= 15;
    }

    return Math.max(0, Math.min(100, score));
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const getScoreIcon = (score) => {
    if (score >= 80) return CheckCircle;
    if (score >= 60) return AlertTriangle;
    return XCircle;
  };

  if (!forecast) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">Loading activity recommendations...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Activity Planner</h2>
        <Calendar className="w-6 h-6 text-accent" />
      </div>

      {/* Activity Selection */}
      <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
        <h3 className="font-semibold text-white mb-3">Plan Your Activity</h3>
        <div className="flex flex-wrap gap-2">
          {user.followedActivities.map((activity) => (
            <button
              key={activity}
              onClick={() => setSelectedActivity(activity)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                selectedActivity === activity
                  ? 'bg-accent text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {activity.charAt(0).toUpperCase() + activity.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Current Recommendation */}
      {selectedActivity && weatherData && airQuality && (
        <div className="bg-gradient-to-br from-accent/10 to-blue-500/10 rounded-lg p-6 border border-accent/20">
          <h3 className="font-semibold text-white mb-3">Right Now</h3>
          {(() => {
            const recommendation = getActivityRecommendation(selectedActivity, weatherData, airQuality);
            const Icon = getScoreIcon(recommendation?.ideal ? 85 : 45);
            
            return (
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Icon className={`w-6 h-6 ${recommendation?.ideal ? 'text-green-400' : 'text-yellow-400'}`} />
                  <span className={`font-medium ${recommendation?.ideal ? 'text-green-400' : 'text-yellow-400'}`}>
                    {recommendation?.ideal ? 'Excellent Conditions' : 'Fair Conditions'}
                  </span>
                </div>
                
                {recommendation?.tips && recommendation.tips.length > 0 && (
                  <div className="space-y-1">
                    {recommendation.tips.map((tip, index) => (
                      <p key={index} className="text-gray-300 text-sm">• {tip}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* Hourly Recommendations */}
      {selectedActivity && (
        <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
          <h3 className="font-semibold text-white mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Best Times Today
          </h3>
          
          <div className="space-y-3">
            {forecast.hourly.slice(0, 12).map((hour, index) => {
              const score = getRecommendationScore(selectedActivity, hour);
              const ScoreIcon = getScoreIcon(score);
              
              return (
                <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <p className="text-white font-medium">
                        {new Date(hour.time).getHours()}:00
                      </p>
                      <p className="text-gray-400 text-xs">
                        {new Date(hour.time).toLocaleDateString([], { weekday: 'short' })}
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-6 text-sm text-gray-300">
                      <div className="flex items-center space-x-1">
                        <Thermometer className="w-4 h-4" />
                        <span>{Math.round(hour.temp)}°F</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Wind className="w-4 h-4" />
                        <span>{Math.round(hour.wind_speed)} mph</span>
                      </div>
                      {hour.precipitation > 0 && (
                        <div className="flex items-center space-x-1">
                          <span className="text-blue-400">{hour.precipitation}%</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <ScoreIcon className={`w-5 h-5 ${getScoreColor(score)}`} />
                    <span className={`font-medium ${getScoreColor(score)}`}>
                      {score}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Weekly Overview */}
      <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
        <h3 className="font-semibold text-white mb-4">7-Day Outlook</h3>
        
        <div className="space-y-2">
          {forecast.daily.slice(0, 7).map((day, index) => {
            const avgScore = getRecommendationScore(selectedActivity, {
              temp: (day.temp_max + day.temp_min) / 2,
              wind_speed: 10,
              precipitation: day.precipitation
            });
            const ScoreIcon = getScoreIcon(avgScore);
            
            return (
              <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-16 text-center">
                    <p className="text-white font-medium">
                      {index === 0 ? 'Today' : day.date.toLocaleDateString([], { weekday: 'short' })}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-300">
                    <span>{Math.round(day.temp_max)}° / {Math.round(day.temp_min)}°</span>
                    {day.precipitation > 0 && (
                      <span className="text-blue-400">{day.precipitation}%</span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <ScoreIcon className={`w-5 h-5 ${getScoreColor(avgScore)}`} />
                  <span className={`font-medium ${getScoreColor(avgScore)}`}>
                    {avgScore}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Activity Management */}
      <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
        <h3 className="font-semibold text-white mb-4">Manage Activities</h3>
        <ActivitySelector />
      </div>
    </div>
  );
};

export default ActivityPlanner;