import React from 'react';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow,
  MapPin,
  Clock
} from 'lucide-react';

const getWeatherIcon = (condition) => {
  switch (condition) {
    case 'sunny':
      return Sun;
    case 'cloudy':
      return Cloud;
    case 'partly_cloudy':
      return Cloud;
    case 'rainy':
      return CloudRain;
    case 'snow':
      return CloudSnow;
    default:
      return Sun;
  }
};

const WeatherCard = ({ variant = 'current', data, location }) => {
  if (variant === 'current') {
    const Icon = getWeatherIcon(data.current.condition);
    
    return (
      <div className="bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-xl p-6 backdrop-blur-sm border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2 text-gray-300">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{location?.name || 'Current Location'}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-300">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-5xl font-bold text-white mb-2">
              {Math.round(data.current.temp)}°F
            </h2>
            <p className="text-gray-300 text-lg">
              {data.current.description}
            </p>
          </div>
          
          <div className="text-right">
            <Icon className="w-16 h-16 text-yellow-400 mb-2" />
            <p className="text-gray-300 text-sm">
              H: {Math.round(data.current.temp + 5)}° L: {Math.round(data.current.temp - 8)}°
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'forecast') {
    return (
      <div className="bg-surface/50 rounded-lg p-4 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-300 text-sm">{data.day}</span>
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full"></div>
            <span className="text-white font-medium">
              {Math.round(data.high)}° / {Math.round(data.low)}°
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'alert') {
    return (
      <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
          <div>
            <h4 className="font-medium text-orange-400">{data.title}</h4>
            <p className="text-orange-300 text-sm mt-1">{data.message}</p>
            <p className="text-orange-500 text-xs mt-2">{data.time}</p>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default WeatherCard;