import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import axios from 'axios';
import 'leaflet/dist/leaflet.css';
import './WeatherMap.css';

// Fix for default markers
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (e) => {
      onMapClick(e.latlng);
    },
  });
  return null;
}

const WeatherMap = () => {
  const [markers, setMarkers] = useState([]);
  const [weatherLayer, setWeatherLayer] = useState('temp');

  const handleMapClick = async (latlng) => {
    try {
      // Get city name from coordinates (reverse geocoding simulation)
      const cityName = `Location ${markers.length + 1}`;
      
      const response = await axios.get(`/weather/${cityName}`);
      
      const newMarker = {
        id: Date.now(),
        position: [latlng.lat, latlng.lng],
        weather: response.data
      };
      
      setMarkers(prev => [...prev, newMarker]);
    } catch (error) {
      console.error('Failed to fetch weather:', error);
    }
  };

  const getWeatherTileUrl = () => {
    const layers = {
      temp: 'temp_new',
      precipitation: 'precipitation_new',
      clouds: 'clouds_new',
      wind: 'wind_new'
    };
    
    return `https://tile.openweathermap.org/map/${layers[weatherLayer]}/{z}/{x}/{y}.png?appid=demo_key`;
  };

  return (
    <div className="weather-map-container">
      <div className="map-controls">
        <h3>Weather Map</h3>
        <div className="layer-controls">
          <button 
            className={weatherLayer === 'temp' ? 'active' : ''}
            onClick={() => setWeatherLayer('temp')}
          >
            Temperature
          </button>
          <button 
            className={weatherLayer === 'precipitation' ? 'active' : ''}
            onClick={() => setWeatherLayer('precipitation')}
          >
            Rain
          </button>
          <button 
            className={weatherLayer === 'clouds' ? 'active' : ''}
            onClick={() => setWeatherLayer('clouds')}
          >
            Clouds
          </button>
          <button 
            className={weatherLayer === 'wind' ? 'active' : ''}
            onClick={() => setWeatherLayer('wind')}
          >
            Wind
          </button>
        </div>
      </div>
      
      <MapContainer
        center={[40.7128, -74.0060]}
        zoom={8}
        className="weather-map"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        
        <TileLayer
          url={getWeatherTileUrl()}
          opacity={0.6}
        />
        
        <MapClickHandler onMapClick={handleMapClick} />
        
        {markers.map(marker => (
          <Marker key={marker.id} position={marker.position}>
            <Popup>
              <div className="weather-popup">
                <h4>{marker.weather.city}</h4>
                <p>🌡️ {marker.weather.temperature}°C</p>
                <p>💧 {marker.weather.humidity}%</p>
                <p>💨 {marker.weather.windSpeed} m/s</p>
                <p>{marker.weather.description}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      <div className="map-info">
        <p>Click anywhere on the map to get weather data</p>
      </div>
    </div>
  );
};

export default WeatherMap;