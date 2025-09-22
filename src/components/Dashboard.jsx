import React, { useEffect } from 'react';
import { useWeather } from '../contexts/WeatherContext';
import { useUser } from '../contexts/UserContext';
import WeatherCard from './WeatherCard';
import ActivitySelector from './ActivitySelector';
import { 
  Thermometer, 
  Wind, 
  Droplets, 
  Eye, 
  Gauge,
  Sun,
  MapPin,
  TrendingUp
} from 'lucide-react';

const Dashboard = () => {
  const { weatherData, forecast, airQuality, loading, error, fetchWeatherData } = useWeather();
  const { user } = useUser();

  useEffect(() => {
    if (user.savedLocations.length > 0) {
      const primaryLocation = user.savedLocations[0];
      fetchWeatherData(primaryLocation.latitude, primaryLocation.longitude);
    }
  }, [user.savedLocations]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  if (!weatherData) return null;

  const currentLocation = user.savedLocations[0];

  return (
    <div className="space-y-6">
      {/* Current Weather Hero */}
      <WeatherCard variant="current" data={weatherData} location={currentLocation} />

      {/* Weather Alerts */}
      {weatherData.alerts && weatherData.alerts.length > 0 && (
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4">
          <h3 className="font-semibold text-orange-400 mb-2">Weather Alerts</h3>
          {weatherData.alerts.map((alert) => (
            <div key={alert.id} className="text-orange-300 text-sm">
              {alert.message}
            </div>
          ))}
        </div>
      )}

      {/* Current Conditions Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-surface/50 rounded-lg p-4 backdrop-blur-sm">
          <div className="flex items-center space-x-2 text-gray-300 mb-2">
            <Thermometer className="w-4 h-4" />
            <span className="text-sm">Feels Like</span>
          </div>
          <p className="text-xl font-semibold text-white">
            {Math.round(weatherData.current.feels_like)}°F
          </p>
        </div>

        <div className="bg-surface/50 rounded-lg p-4 backdrop-blur-sm">
          <div className="flex items-center space-x-2 text-gray-300 mb-2">
            <Wind className="w-4 h-4" />
            <span className="text-sm">Wind</span>
          </div>
          <p className="text-xl font-semibold text-white">
            {Math.round(weatherData.current.wind_speed)} mph
          </p>
        </div>

        <div className="bg-surface/50 rounded-lg p-4 backdrop-blur-sm">
          <div className="flex items-center space-x-2 text-gray-300 mb-2">
            <Droplets className="w-4 h-4" />
            <span className="text-sm">Humidity</span>
          </div>
          <p className="text-xl font-semibold text-white">
            {weatherData.current.humidity}%
          </p>
        </div>

        <div className="bg-surface/50 rounded-lg p-4 backdrop-blur-sm">
          <div className="flex items-center space-x-2 text-gray-300 mb-2">
            <Sun className="w-4 h-4" />
            <span className="text-sm">UV Index</span>
          </div>
          <p className="text-xl font-semibold text-white">
            {weatherData.current.uv_index}
          </p>
        </div>
      </div>

      {/* Hourly Forecast */}
      {forecast && (
        <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
          <h3 className="font-semibold text-white mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            24-Hour Forecast
          </h3>
          <div className="flex space-x-4 overflow-x-auto pb-2">
            {forecast.hourly.slice(0, 12).map((hour, index) => (
              <div key={index} className="flex-shrink-0 text-center">
                <p className="text-xs text-gray-400 mb-2">
                  {new Date(hour.time).getHours()}:00
                </p>
                <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mb-2 flex items-center justify-center">
                  <Sun className="w-4 h-4 text-white" />
                </div>
                <p className="text-sm font-medium text-white">
                  {Math.round(hour.temp)}°
                </p>
                {hour.precipitation > 0 && (
                  <p className="text-xs text-blue-400">
                    {hour.precipitation}%
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Air Quality */}
      {airQuality && (
        <div className="bg-surface/30 rounded-lg p-4 backdrop-blur-sm">
          <h3 className="font-semibold text-white mb-4">Air Quality</h3>
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-300">AQI</span>
            <span className={`font-semibold ${
              airQuality.aqi <= 50 ? 'text-green-400' :
              airQuality.aqi <= 100 ? 'text-yellow-400' :
              airQuality.aqi <= 150 ? 'text-orange-400' : 'text-red-400'
            }`}>
              {airQuality.aqi}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-400">PM2.5</p>
              <p className="text-white font-medium">{airQuality.pm25}</p>
            </div>
            <div>
              <p className="text-gray-400">PM10</p>
              <p className="text-white font-medium">{airQuality.pm10}</p>
            </div>
            <div>
              <p className="text-gray-400">Ozone</p>
              <p className="text-white font-medium">{airQuality.ozone}</p>
            </div>
          </div>
        </div>
      )}

      {/* Quick Activity Check */}
      <ActivitySelector variant="quick" />
    </div>
  );
};

export default Dashboard;