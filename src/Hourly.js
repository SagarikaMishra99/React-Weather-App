import React from 'react';
import WeatherIcon from './WeatherIcon';

export default function Hourly({ data }) {
  // data.hourly contains arrays aligned by index
  const hourly = data.hourly;
  if (!hourly || !hourly.time) return null;

  // show next 24 entries starting from current time if available
  const times = hourly.time;
  const temps = hourly.temperature_2m;
  const codes = hourly.weathercode || [];
  const wind = hourly.windspeed_10m || [];
  const precip = hourly.precipitation || [];

  // compute start index near current time
  const nowISO = data.current_weather?.time;
  let start = 0;
  if (nowISO) {
    start = times.findIndex(t => t === nowISO);
    if (start === -1) start = 0;
  }
  const slice = times.slice(start, start + 24);

  return (
    <section className="bg-white rounded-lg shadow p-4">
      <h3 className="text-lg font-semibold mb-3">Hourly forecast (next 24 hours)</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {slice.map((t, i) => {
          const idx = start + i;
          return (
            <div key={t} className="p-2 bg-slate-50 rounded text-center">
              <div className="text-xs text-slate-500">{t.replace('T',' ').slice(11,16)}</div>
              <div className="text-sm font-semibold">{Math.round(temps[idx])}°C</div>
              <div className="text-xs">{WeatherIcon(codes[idx])}</div>
              <div className="text-xs text-slate-600">{Math.round(wind[idx]||0)} km/h</div>
              <div className="text-xs text-slate-600">{(precip[idx]||0)} mm</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
