import React, { useState } from 'react';
import Weather from './components/Weather';
import WeatherMap from './components/WeatherMap';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('search');

  return (
    <div className="App">
      <header className="App-header">
        <h1>Weather App</h1>
        <div className="tab-buttons">
          <button 
            className={activeTab === 'search' ? 'active' : ''}
            onClick={() => setActiveTab('search')}
          >
            Search
          </button>
          <button 
            className={activeTab === 'map' ? 'active' : ''}
            onClick={() => setActiveTab('map')}
          >
            Map
          </button>
        </div>
      </header>
      
      <div className="content">
        {activeTab === 'search' && <Weather />}
        {activeTab === 'map' && <WeatherMap />}
      </div>
    </div>
  );
}

export default App;