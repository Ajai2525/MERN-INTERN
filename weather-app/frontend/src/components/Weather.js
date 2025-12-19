import React, { useState } from 'react';
import axios from 'axios';
import './Weather.css';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError('');
    
    try {
      const response = await axios.get(`/weather/${city}`);
      setWeatherData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch weather data');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-container">
      <form onSubmit={fetchWeather} className="weather-form">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          className="city-input"
        />
        <button type="submit" disabled={loading} className="search-btn">
          {loading ? 'Loading...' : 'Get Weather'}
        </button>
      </form>

      {error && <div className="error">{error}</div>}

      {weatherData && (
        <div className="weather-info">
          <h2>{weatherData.city}</h2>
          <div className="weather-details">
            <div className="weather-item">
              <span className="label">Temperature:</span>
              <span className="value">{weatherData.temperature}°C</span>
            </div>
            <div className="weather-item">
              <span className="label">Humidity:</span>
              <span className="value">{weatherData.humidity}%</span>
            </div>
            <div className="weather-item">
              <span className="label">Wind Speed:</span>
              <span className="value">{weatherData.windSpeed} m/s</span>
            </div>
            <div className="weather-item">
              <span className="label">Description:</span>
              <span className="value">{weatherData.description}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;