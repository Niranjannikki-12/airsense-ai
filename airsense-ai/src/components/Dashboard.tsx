import { motion } from 'motion/react';
import { Wind, Thermometer, Droplets, MapPin, Gauge, ShieldAlert, BadgeInfo, CalendarDays } from 'lucide-react';
import { CityAirQuality, ForecastDataPoint } from '../types';

interface DashboardProps {
  cityData: CityAirQuality;
  forecast: ForecastDataPoint[];
  allCities: CityAirQuality[];
  onSelectCity: (cityName: string) => void;
}

export default function Dashboard({ cityData, forecast, allCities, onSelectCity }: DashboardProps) {
  
  // Color code based on AQI
  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return { title: 'Good', stroke: '#10b981', glow: 'shadow-emerald-500/10', border: 'border-emerald-500/20', text: 'text-emerald-500', bg: 'bg-emerald-500/10' };
    if (aqi <= 100) return { title: 'Moderate', stroke: '#eab308', glow: 'shadow-amber-500/10', border: 'border-amber-500/20', text: 'text-amber-500', bg: 'bg-amber-500/10' };
    if (aqi <= 150) return { title: 'Sensitive Groups', stroke: '#f97316', glow: 'shadow-orange-500/10', border: 'border-orange-500/20', text: 'text-orange-500', bg: 'bg-orange-500/10' };
    if (aqi <= 200) return { title: 'Unhealthy', stroke: '#ef4444', glow: 'shadow-red-500/10', border: 'border-red-500/20', text: 'text-red-500', bg: 'bg-red-500/10' };
    if (aqi <= 300) return { title: 'Very Unhealthy', stroke: '#a855f7', glow: 'shadow-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-500', bg: 'bg-purple-500/10' };
    return { title: 'Hazardous', stroke: '#be123c', glow: 'shadow-rose-950/10', border: 'border-rose-950/20', text: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-500/20' };
  };

  const theme = getAQIColor(cityData.aqi);

  // Pollutant definitions
  const pollutantDetails = [
    { key: 'pm25', name: 'PM2.5', label: 'Fine Particulates', val: cityData.pollutants.pm25, unit: 'µg/m³', desc: 'Microscopic particles entering deep lungs and blood Streams.', normal: '0 - 12' },
    { key: 'pm10', name: 'PM10', label: 'Coarse Particulates', val: cityData.pollutants.pm10, unit: 'µg/m³', desc: 'Coarse dust, soot, and pollen triggering acute sinus irritation.', normal: '0 - 54' },
    { key: 'co', name: 'Carbon Monoxide', label: 'CO', val: cityData.pollutants.co, unit: 'mg/m³', desc: 'Odorless combustion exhaust restricting general cellular oxygen flow.', normal: '0 - 9.0' },
    { key: 'no2', name: 'Nitrogen Oxide', label: 'NO₂', val: cityData.pollutants.no2, unit: 'µg/m³', desc: 'Emitted from vehicles, fueling lung infection and asthmatic flare-ups.', normal: '0 - 53' },
    { key: 'o3', name: 'Ozone', label: 'O₃', val: cityData.pollutants.o3, unit: 'µg/m³', desc: 'Ground smog reacting to heat, causing lung constriction and coughing.', normal: '0 - 70' }
  ];

  // Calculate SVG Circle Parameters
  const radius = 80;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  // Map index proportion to circle arc (restricted to 350 for normal max threshold)
  const aqiPercentage = Math.min(100, (cityData.aqi / 300) * 100);
  const strokeOffset = circumference - (aqiPercentage / 100) * circumference;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-8">
      
      {/* Header and City Select Block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-extrabold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase">TELEMETRY DECK</span>
          <h1 className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Sensor Analytics Engine
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
            Real-time feed streaming from global sensor grids. Selected node: <span className="font-semibold text-slate-850 dark:text-slate-200">{cityData.name}, {cityData.country}</span>
          </p>
        </div>

        {/* Dynamic Selector Dropdown */}
        <div className="flex items-center gap-2">
          <MapPin className="h-4.5 w-4.5 text-cyan-500 animate-bounce" />
          <select
            id="city-selector"
            value={cityData.name}
            onChange={(e) => onSelectCity(e.target.value)}
            className="px-4 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 font-sans font-bold text-xs shadow-sm hover:border-cyan-500/40 focus:outline-none focus:border-cyan-500"
          >
            {allCities.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name} ({c.country})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Radical Gauge & AQI Highlight Box */}
        <div className={`rounded-3xl p-6 backdrop-blur-md bg-white/60 dark:bg-slate-900/40 border ${theme.border} shadow-xl flex flex-col items-center justify-center relative overflow-hidden transition-all duration-300`}>
          <div className="absolute top-2 right-2 p-1.5 opacity-60">
            <Gauge className="h-4.5 w-4.5 text-slate-400" />
          </div>

          <h3 className="font-sans text-xs font-mono font-semibold text-slate-400 tracking-wider mb-6">ATMOSPHERIC SCORE</h3>

          {/* Graphical Radial Segment */}
          <div className="relative flex items-center justify-center w-48 h-48">
            <svg className="w-full h-full transform -rotate-90">
              {/* Back Ring shadow */}
              <circle
                cx="96"
                cy="96"
                r={radius}
                className="stroke-slate-100 dark:stroke-slate-800/60"
                strokeWidth={strokeWidth}
                fill="transparent"
              />
              {/* Core Arc progress */}
              <motion.circle
                cx="96"
                cy="96"
                r={radius}
                stroke={theme.stroke}
                strokeWidth={strokeWidth}
                fill="transparent"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: strokeOffset }}
                transition={{ duration: 1, ease: 'easeOut' }}
                strokeLinecap="round"
              />
            </svg>

            {/* In-gauge AQI values */}
            <div className="absolute text-center flex flex-col items-center justify-center">
              <span className="font-sans text-5xl font-extrabold text-slate-900 dark:text-white leading-none">
                {cityData.aqi}
              </span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 mt-2">AQI INDEX</span>
            </div>
          </div>

          {/* Indicator Status Badge */}
          <div className={`mt-6 px-4 py-2 ${theme.bg} rounded-2xl border ${theme.border} text-center`}>
            <p className={`font-sans text-xs font-black tracking-wide ${theme.text} uppercase`}>
              {theme.title}
            </p>
          </div>

          <p className="mt-4 font-sans text-xs text-center text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
            Refreshed at {new Date(cityData.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}. Local telemetry captures safe index vectors.
          </p>
        </div>

        {/* Detailed Pollutants Box */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="backdrop-blur-md bg-white/60 dark:bg-slate-900/40 rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-sans font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5 leading-none">
                  <ShieldAlert className="h-4 w-4 text-cyan-500" />
                  Primary Pollutant Particulates
                </h3>
                <span className="font-mono text-[10px] text-slate-400">Values in standard AQI scales</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-xs mb-6">
                Hover or inspect pollutant metric blocks below to analyze exact respiratory and systemic health factors.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4" id="pollutant-cards-grid">
              {pollutantDetails.map((item) => {
                const limitStr = item.normal;
                return (
                  <div
                    key={item.key}
                    id={`pollutant-card-${item.key}`}
                    className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/40 dark:border-slate-805/40 hover:border-cyan-500/25 dark:hover:border-cyan-500/20 shadow-sm transition-all duration-300 relative group"
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-sans text-xs font-bold text-slate-900 dark:text-white">{item.name}</span>
                      <span className="font-mono text-[9px] text-slate-400 uppercase">{item.label}</span>
                    </div>
                    <div className="mt-2.5 flex items-baseline gap-1">
                      <span className="font-sans text-xl font-extrabold text-slate-900 dark:text-white">{item.val}</span>
                      <span className="font-sans text-[10px] text-slate-400 font-medium">{item.unit}</span>
                    </div>
                    <p className="font-mono text-[9px] text-cyan-600 dark:text-cyan-400 mt-2 bg-cyan-500/5 px-1.5 py-0.5 rounded w-fit">
                      Safe threshold: {limitStr}
                    </p>
                    {/* Hover detail box */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute inset-0 bg-slate-950/95 rounded-2xl p-3 flex flex-col justify-between text-white pointer-events-none z-10">
                      <p className="text-[10px] leading-relaxed text-slate-300 font-sans">{item.desc}</p>
                      <span className="text-[9px] text-cyan-400 font-mono tracking-wide">UNIT: {item.unit}</span>
                    </div>
                  </div>
                );
              })}

              {/* Climate auxiliary widget */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 dark:from-slate-950/60 dark:to-slate-950/40 border border-cyan-500/15 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                <span className="font-sans text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-1 leading-none uppercase tracking-wide">
                  <Thermometer className="h-3.5 w-3.5 text-orange-500 font-black" />
                  Current Climate
                </span>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <div className="flex items-center gap-1">
                    <Thermometer className="h-4 w-4 text-slate-400" />
                    <div>
                      <p className="text-[10px] text-slate-400 leading-none">Temp</p>
                      <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{cityData.temp}°C</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Droplets className="h-4 w-4 text-slate-400" />
                    <div>
                      <p className="text-[10px] text-slate-400 leading-none">Humid</p>
                      <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{cityData.humidity}%</span>
                    </div>
                  </div>
                </div>
                <div className="border-t border-slate-200/30 dark:border-slate-800/40 pt-2 mt-2 flex items-center justify-between">
                  <span className="text-[9px] text-slate-400 font-mono uppercase tracking-wider">{cityData.condition}</span>
                  <div className="flex items-center gap-1 text-[10px] text-slate-500">
                    <Wind className="h-3 w-3 animate-spin-slow" />
                    <span>{cityData.windSpeed} km/h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Day Outlook Section */}
      <div className="backdrop-blur-md bg-white/60 dark:bg-slate-900/40 rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-xl" id="forecast-section">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-1.5 bg-gradient-to-tr from-cyan-500 to-blue-500 rounded-lg text-white">
            <CalendarDays className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="font-sans text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider leading-none">
              Predictive 120-Hour AQI Trend Forecast
            </h3>
            <p className="text-slate-400 text-[10px] mt-1 uppercase tracking-widest font-mono">Simulated meteorological trends</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {forecast.map((day, i) => {
            const dayTheme = getAQIColor(day.aqi);
            return (
              <div
                key={i}
                className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/40 dark:border-slate-805/40 hover:scale-[1.02] duration-300 flex flex-col items-center justify-between gap-3 text-center"
              >
                <span className="font-sans text-xs font-extrabold text-slate-800 dark:text-slate-100">
                  {day.day}
                </span>

                <div className="w-12 h-12 rounded-full border border-slate-100 dark:border-slate-800 flex items-center justify-center bg-white dark:bg-slate-950 font-bold text-sm text-slate-900 dark:text-white shadow-inner">
                  {day.aqi}
                </div>

                <div className="w-full">
                  <span className={`text-[9px] font-black uppercase tracking-wider block ${dayTheme.text} px-2 py-0.5 rounded-md ${dayTheme.bg}`}>
                    {dayTheme.title.split(' ')[0]}
                  </span>
                  <p className="text-[10px] text-slate-400 font-mono mt-1.5">
                    Avg Temp: <span className="text-slate-600 dark:text-slate-200 font-bold">{day.temp}°C</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
