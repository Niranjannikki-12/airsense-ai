import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import PollutionMap from './components/PollutionMap';
import HealthRecommendationPanel from './components/HealthRecommendationPanel';
import AIChatAssistant from './components/AIChatAssistant';
import AnalyticsPage from './components/AnalyticsPage';
import { CityAirQuality, ForecastDataPoint } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [darkMode, setDarkMode] = useState<boolean>(true); // Defaults to premium futuristic dark mode
  const [allCities, setAllCities] = useState<CityAirQuality[]>([]);
  const [activeCity, setActiveCity] = useState<CityAirQuality | null>(null);
  const [forecast, setForecast] = useState<ForecastDataPoint[]>([]);
  const [activeCityName, setActiveCityName] = useState<string>('Los Angeles');
  const [loading, setLoading] = useState<boolean>(true);

  // Synchronize dynamic Dark Mode with DOM
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // On mount: Fetch all monitored sensor nodes
  useEffect(() => {
    async function loadCities() {
      try {
        const res = await fetch('/api/aqi/cities');
        if (res.ok) {
          const data = await res.json();
          setAllCities(data);
        }
      } catch (err) {
        console.error('Failed to load cities config from Express backend:', err);
      }
    }
    loadCities();
  }, []);

  // Reactive Fetching: Reload variables when selected city changes
  useEffect(() => {
    async function loadCityData() {
      setLoading(true);
      try {
        // 1. Fetch current sensor info
        const resCurrent = await fetch(`/api/aqi/current?city=${encodeURIComponent(activeCityName)}`);
        if (resCurrent.ok) {
          const currentData = await resCurrent.ok ? await resCurrent.json() : null;
          if (currentData) setActiveCity(currentData);
        }

        // 2. Fetch forecast predictions
        const resForecast = await fetch(`/api/aqi/forecast?city=${encodeURIComponent(activeCityName)}`);
        if (resForecast.ok) {
          const forecastData = await resForecast.json();
          setForecast(forecastData);
        }
      } catch (err) {
        console.error('Error fetching dynamic full-stack variables:', err);
      } finally {
        setLoading(false);
      }
    }
    loadCityData();
  }, [activeCityName]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleSelectCityName = (cityName: string) => {
    setActiveCityName(cityName);
  };

  const startExploring = () => {
    setActiveTab('dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col justify-start bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 pb-16 relative">
      
      {/* Dynamic Cosmic Backlit Gradients */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] rounded-full bg-cyan-500/10 dark:bg-cyan-600/5 blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] rounded-full bg-blue-500/10 dark:bg-indigo-600/5 blur-3xl pointer-events-none -z-10" />

      {/* Floating Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* Main Panel Ingest Content */}
      <main className="flex-1 w-full pt-6">
        {activeTab === 'landing' && (
          <LandingPage onStartExploring={startExploring} />
        )}

        {activeTab !== 'landing' && (loading || !activeCity) ? (
          <div className="h-[75vh] w-full flex flex-col items-center justify-center text-slate-400 gap-4" id="app-loading-state">
            <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
            <p className="font-mono text-xs uppercase tracking-widest">Sychronizing active atmospheric feeds...</p>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && activeCity && (
              <Dashboard
                cityData={activeCity}
                forecast={forecast}
                allCities={allCities}
                onSelectCity={handleSelectCityName}
              />
            )}

            {activeTab === 'map' && activeCity && (
              <PollutionMap
                cities={allCities.length > 0 ? allCities : (activeCity ? [activeCity] : [])}
                onSelectCity={handleSelectCityName}
                activeCity={activeCity}
              />
            )}

            {activeTab === 'analytics' && activeCity && (
              <AnalyticsPage activeCity={activeCity} />
            )}

            {activeTab === 'health' && activeCity && (
              <HealthRecommendationPanel cityData={activeCity} />
            )}

            {activeTab === 'ai-assistant' && (
              <AIChatAssistant />
            )}
          </>
        )}
      </main>
    </div>
  );
}
