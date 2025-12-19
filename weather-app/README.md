# MERN Stack Weather Application

A complete weather application built with MongoDB, Express.js, React.js, and Node.js that fetches real-time weather data from OpenWeatherMap API.

## Features

- Search weather by city name
- Display temperature, humidity, wind speed, and weather description
- Store search history in MongoDB
- Clean and responsive UI
- Error handling for invalid cities

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- OpenWeatherMap API key

## Installation

### 1. Clone and Setup

```bash
cd weather-app
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in backend folder:
```
OPENWEATHER_API_KEY=your_api_key_here
MONGODB_URI=mongodb://localhost:27017/weatherapp
PORT=5000
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## Getting API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for free account
3. Get your API key from dashboard
4. Add it to backend `.env` file

## Running the Application

### Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```

### Start Frontend (Terminal 2)
```bash
cd frontend
npm start
```

The application will open at `http://localhost:3000`

## Project Structure

```
weather-app/
├── backend/
│   ├── models/
│   │   └── Weather.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Weather.js
│   │   │   └── Weather.css
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
└── README.md
```

## API Endpoints

- `GET /weather/:city` - Get weather data for a city

## Technologies Used

- **Frontend**: React.js, Axios, CSS3
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB
- **API**: OpenWeatherMap API