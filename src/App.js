import React, { useState, useEffect } from 'react';
import Weather from './Weather';
import Hourly from './Hourly';

const RECENT_KEY = 'weather-now-recent';

export default function App() {
  const [query, setQuery] = useState('');
  const [candidates, setCandidates] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(RECENT_KEY);
    if (saved) setRecent(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (selected) {
      // add to recent (top, unique, max 6)
      setRecent(prev => {
        const next = [selected.name, ...prev.filter(r => r !== selected.name)].slice(0,6);
        localStorage.setItem(RECENT_KEY, JSON.stringify(next));
        return next;
      });
    }
  }, [selected]);

  async function handleSearch(e) {
    e && e.preventDefault();
    const q = query.trim();
    if (!q) {
      setError('Please enter a city name.');
      return;
    }
    setError(null);
    setLoading(true);
    setCandidates([]);
    setSelected(null);
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=10`
      );
      if (!geoRes.ok) throw new Error('Geocoding failed');
      const geoJson = await geoRes.json();
      if (!geoJson || !geoJson.results || geoJson.results.length === 0) {
        setError('City not found. Try a different name.');
        setLoading(false);
        return;
      }
      // If multiple results, show candidates for user to choose
      setCandidates(geoJson.results);
      // If only 1 result, auto select it
      if (geoJson.results.length === 1) {
        selectLocation(geoJson.results[0]);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to fetch geocoding. Check your connection.');
    } finally {
      setLoading(false);
    }
  }

  async function selectLocation(loc) {
    setError(null);
    setLoading(true);
    setCandidates([]);
    try {
      const selectedInfo = {
        name: loc.name + (loc.admin1 ? (', ' + loc.admin1) : '') + (loc.country ? (', ' + loc.country) : ''),
        latitude: loc.latitude,
        longitude: loc.longitude,
        timezone: loc.timezone || 'auto'
      };
      // fetch current weather + hourly for next 24 hours
      const params = [
        'current_weather=true',
        'hourly=temperature_2m,apparent_temperature,precipitation,weathercode,windspeed_10m',
        'forecast_days=2',
        'timezone=auto'
      ].join('&');
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${selectedInfo.latitude}&longitude=${selectedInfo.longitude}&${params}`
      );
      if (!weatherRes.ok) throw new Error('Weather fetch failed');
      const weatherJson = await weatherRes.json();
      if (!weatherJson) {
        setError('Weather data not available for this location.');
        setLoading(false);
        return;
      }
      setSelected({ ...selectedInfo, ...weatherJson });
      setQuery('');
    } catch (err) {
      console.error(err);
      setError('Failed to fetch weather. Try again later.');
    } finally {
      setLoading(false);
    }
  }

  function handleRecentClick(name) {
    // on clicking recent, populate and search again
    setQuery(name);
    // trigger search automatically
    // small timeout to allow state update and user see query populated
    setTimeout(() => {
      document.getElementById('searchForm')?.dispatchEvent(new Event('submit', {cancelable: true, bubbles: true}));
    }, 150);
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-6">
          <h1 className="text-3xl font-semibold">Weather Now</h1>
          <p className="text-sm text-slate-600 mt-1">Current weather for any city — powered by Open‑Meteo</p>
        </header>

        <form id="searchForm" onSubmit={handleSearch} className="flex gap-2 mb-3">
          <input
            aria-label="Search city"
            placeholder="Search city (e.g. London, Mumbai, New York)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 rounded-lg p-3 border"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-sky-600 text-white rounded-lg font-semibold disabled:opacity-60"
          >
            Search
          </button>
        </form>

        {loading && <div className="p-3 bg-white rounded shadow mb-3">Loading…</div>}
        {error && <div className="p-3 bg-red-50 text-red-700 rounded mb-3">{error}</div>}

        {candidates && candidates.length > 0 && (
          <div className="mb-3 p-3 bg-white rounded shadow">
            <div className="font-medium mb-2">Select the correct location</div>
            <ul className="space-y-2 max-h-60 overflow-auto">
              {candidates.map((c, idx) => (
                <li key={idx} className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{c.name} {c.admin1 ? `, ${c.admin1}` : ''}</div>
                    <div className="text-sm text-slate-500">{c.country} — {c.latitude.toFixed(3)}, {c.longitude.toFixed(3)}</div>
                  </div>
                  <button
                    onClick={() => selectLocation(c)}
                    className="ml-4 px-3 py-1 bg-sky-500 text-white rounded"
                  >
                    Choose
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {recent && recent.length > 0 && (
          <div className="mb-3 p-3 bg-white rounded shadow">
            <div className="font-medium mb-2">Recent searches</div>
            <div className="flex flex-wrap gap-2">
              {recent.map((r) => (
                <button key={r} onClick={() => handleRecentClick(r)} className="px-3 py-1 bg-slate-100 rounded">
                  {r}
                </button>
              ))}
            </div>
          </div>
        )}

        {selected && (
          <>
            <Weather city={selected} />
            <Hourly data={selected} />
          </>
        )}

        <footer className="text-center text-sm text-slate-500 mt-6">
          Data from Open‑Meteo · No API key required
        </footer>
      </div>
    </div>
  );
}
