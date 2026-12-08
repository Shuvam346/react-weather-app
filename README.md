# SkyCast — React Weather App

A Vite + React weather app built with React Router and the free Open-Meteo API.

## Features
- Home, About, and Contact pages
- Reusable Navbar and WeatherCard components
- `useWeather` custom hook for fetching current weather
- City selector for Kathmandu, Tokyo, London, New York, and Sydney
- Loading and error states
- Responsive layout

## Run locally
1. Install Node.js (LTS) if it is not already installed.
2. Open this project folder in VS Code.
3. Open the terminal in VS Code and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build for production
```bash
npm run build
```

Weather data is fetched from https://open-meteo.com/ . No API key is required.
