import React from 'react';

// mapping for weather codes
const weatherCodeMap = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Drizzle: Light',
  53: 'Drizzle: Moderate',
  55: 'Drizzle: Dense intensity',
  56: 'Freezing Drizzle: Light',
  57: 'Freezing Drizzle: Dense intensity',
  61: 'Rain: Slight',
  63: 'Rain: Moderate',
  65: 'Rain: Heavy intensity',
  66: 'Freezing Rain: Light',
  67: 'Freezing Rain: Heavy intensity',
  71: 'Snow fall: Slight',
  73: 'Snow fall: Moderate',
  75: 'Snow fall: Heavy intensity',
  77: 'Snow grains',
  80: 'Rain showers: Slight',
  81: 'Rain showers: Moderate',
  82: 'Rain showers: Violent',
  85: 'Snow showers slight',
  86: 'Snow showers heavy',
  95: 'Thunderstorm: Slight or moderate',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail'
};

export default function Weather({ city }) {
  const cw = city.current_weather;
  const desc = weatherCodeMap[cw?.weathercode] || 'Unknown';
  return (
    <section className="bg-white rounded-lg shadow p-4 mb-4">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-semibold">{city.name}</h2>
          <div className="text-sm text-slate-500">Timezone: {city.timezone}</div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-bold">{Math.round(cw.temperature)}°C</div>
          <div className="text-sm text-slate-600">{desc}</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="p-3 bg-slate-50 rounded">
          <div className="font-medium">Wind</div>
          <div>{cw.windspeed} km/h</div>
        </div>
        <div className="p-3 bg-slate-50 rounded">
          <div className="font-medium">Wind Dir</div>
          <div>{cw.winddirection}°</div>
        </div>
        <div className="p-3 bg-slate-50 rounded">
          <div className="font-medium">Measured at</div>
          <div>{cw.time}</div>
        </div>
        <div className="p-3 bg-slate-50 rounded">
          <div className="font-medium">Latitude / Longitude</div>
          <div>{city.latitude.toFixed(3)} / {city.longitude.toFixed(3)}</div>
        </div>
      </div>
    </section>
  );
}
