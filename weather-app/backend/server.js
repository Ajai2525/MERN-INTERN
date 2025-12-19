const express = require('express');
const cors = require('cors');
const axios = require('axios');
const mongoose = require('mongoose');
require('dotenv').config();

const Weather = require('./models/Weather');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection (optional for demo)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/weatherapp')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error (using demo mode):', err.message));

// Weather API endpoint
app.get('/weather/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const API_KEY = process.env.OPENWEATHER_API_KEY;
    
    if (!API_KEY || API_KEY === 'demo_key_replace_with_real_key') {
      // Return mock data for demo
      const mockData = {
        city: city.charAt(0).toUpperCase() + city.slice(1),
        temperature: Math.floor(Math.random() * 30) + 5,
        humidity: Math.floor(Math.random() * 40) + 40,
        windSpeed: Math.floor(Math.random() * 10) + 2,
        description: 'partly cloudy'
      };
      
      const weatherSearch = new Weather({ cityName: city });
      await weatherSearch.save().catch(() => {}); // Ignore DB errors for demo
      
      return res.json(mockData);
    }

    // Fetch weather data from OpenWeatherMap
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const weatherData = {
      city: response.data.name,
      temperature: response.data.main.temp,
      humidity: response.data.main.humidity,
      windSpeed: response.data.wind.speed,
      description: response.data.weather[0].description,
      icon: response.data.weather[0].icon
    };

    // Save search to database
    const weatherSearch = new Weather({ cityName: city });
    await weatherSearch.save();

    res.json(weatherData);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      res.status(404).json({ error: 'City not found' });
    } else {
      res.status(500).json({ error: 'Failed to fetch weather data' });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});