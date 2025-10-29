# Weather Now (React) - Open-Meteo

A responsive React app that shows the current weather for any city using the Open-Meteo APIs (geocoding + forecast).

## New features added
- Tailwind CSS (via CDN for quick prototyping)
- If geocoding returns multiple matches, app shows a list so you can choose the correct one
- Recent searches stored in `localStorage` (click to search again)
- Caches and displays hourly forecast for next 24 hours (from Open‑Meteo hourly data)
- Simple emoji-based weather icons for quick glance

## How it works (short)
1. User types a city name and presses Enter or clicks Search.
2. App calls the Open-Meteo Geocoding API to get latitude/longitude.
3. If there are multiple locations, user selects one from the list.
4. App calls Open‑Meteo forecast API with `current_weather=true` and hourly parameters to fetch current and hourly forecast.
5. Displays current weather and hourly forecast.

## Run locally
Make sure you have Node.js (>=16) and npm installed.

```bash
# from project root (where package.json is)
npm install
npm start
```

Open http://localhost:3000 in your browser.

## Files of interest
- `src/App.js` - enhanced search logic, results selection, recent searches
- `src/Weather.js` - displays current weather
- `src/Hourly.js` - shows hourly forecast (next 24 hours)
- `src/WeatherIcon.js` - simple emoji icon helper
- `public/index.html` - includes Tailwind CDN for styling quickly

## Notes
- Tailwind is included via CDN for quick prototyping. For production apps consider installing Tailwind properly and building CSS.
- The app uses Open‑Meteo endpoints and requires no API key.
