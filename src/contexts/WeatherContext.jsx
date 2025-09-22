import React, { createContext, useContext, useState, useEffect } from 'react';

const WeatherContext = createContext();

export const useWeather = () => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used within a WeatherProvider');
  }
  return context;
};

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeatherData = async (latitude, longitude) => {
    setLoading(true);
    setError(null);
    
    try {
      // Mock weather data - in production, use real APIs like OpenWeatherMap
      const mockWeatherData = {
        location: { lat: latitude, lon: longitude },
        current: {
          temp: 48,
          feels_like: 45,
          humidity: 65,
          wind_speed: 12,
          wind_deg: 240,
          pressure: 1013,
          uv_index: 3,
          visibility: 10,
          condition: 'partly_cloudy',
          description: 'Partly cloudy with light winds'
        },
        alerts: [
          {
            id: 'alert-1',
            type: 'temperature',
            message: 'Temperature dropping 10°F in next 2 hours',
            severity: 'moderate',
            time: Date.now()
          }
        ]
      };

      const mockForecast = {
        hourly: Array.from({ length: 24 }, (_, i) => ({
          time: new Date(Date.now() + i * 3600000),
          temp: 48 + Math.sin(i / 4) * 8,
          condition: i % 4 === 0 ? 'sunny' : i % 4 === 1 ? 'cloudy' : i % 4 === 2 ? 'partly_cloudy' : 'rainy',
          precipitation: i % 4 === 3 ? 20 : 0,
          wind_speed: 10 + Math.random() * 10
        })),
        daily: Array.from({ length: 7 }, (_, i) => ({
          date: new Date(Date.now() + i * 86400000),
          temp_max: 55 + Math.random() * 15,
          temp_min: 40 + Math.random() * 10,
          condition: ['sunny', 'cloudy', 'rainy', 'partly_cloudy'][i % 4],
          precipitation: i % 3 === 0 ? 15 : 0,
          humidity: 60 + Math.random() * 20
        }))
      };

      const mockAirQuality = {
        aqi: 65,
        pm25: 12.5,
        pm10: 18.2,
        ozone: 45,
        no2: 22,
        pollen: {
          tree: 'moderate',
          grass: 'low',
          weed: 'high'
        }
      };

      setWeatherData(mockWeatherData);
      setForecast(mockForecast);
      setAirQuality(mockAirQuality);
    } catch (err) {
      setError('Failed to fetch weather data');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getActivityRecommendation = (activity, weatherData, airQuality) => {
    if (!weatherData || !airQuality) return null;

    const { current } = weatherData;
    const recommendations = {
      cycling: {
        ideal: current.temp > 45 && current.temp < 75 && current.wind_speed < 15 && airQuality.aqi < 100,
        tips: [
          current.temp < 50 ? 'Dress in layers - temperature is cool' : '',
          current.wind_speed > 15 ? 'Strong winds - consider indoor training' : '',
          airQuality.aqi > 100 ? 'Poor air quality - limit outdoor exposure' : ''
        ].filter(Boolean)
      },
      running: {
        ideal: current.temp > 40 && current.temp < 70 && airQuality.aqi < 150,
        tips: [
          current.temp > 70 ? 'Hot weather - stay hydrated and run early/late' : '',
          current.uv_index > 6 ? 'High UV - wear sunscreen and hat' : '',
          airQuality.aqi > 100 ? 'Moderate air quality - shorter workout recommended' : ''
        ].filter(Boolean)
      },
      gardening: {
        ideal: current.temp > 50 && current.temp < 80 && current.wind_speed < 20,
        tips: [
          current.uv_index > 7 ? 'High UV - wear protective clothing' : '',
          forecast?.hourly[0]?.precipitation > 0 ? 'Rain expected - good for watering plants' : '',
          current.wind_speed > 20 ? 'Windy conditions - secure light items' : ''
        ].filter(Boolean)
      }
    };

    return recommendations[activity] || null;
  };

  return (
    <WeatherContext.Provider value={{
      weatherData,
      forecast,
      airQuality,
      loading,
      error,
      fetchWeatherData,
      getActivityRecommendation
    }}>
      {children}
    </WeatherContext.Provider>
  );
};