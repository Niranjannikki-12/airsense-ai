import { useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { TrendingUp, HelpCircle, Activity, Hourglass, CalendarRange } from 'lucide-react';
import { CityAirQuality } from '../types';

interface AnalyticsPageProps {
  activeCity: CityAirQuality;
}

interface TrendPoint {
  time: string;
  aqi: number;
  pm25: number;
  pm10: number;
}

export default function AnalyticsPage({ activeCity }: AnalyticsPageProps) {
  const [activeRange, setActiveRange] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [trends, setTrends] = useState<{ daily: TrendPoint[]; weekly: TrendPoint[]; monthly: TrendPoint[] } | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch trend datasets from Express backend dynamically
  useEffect(() => {
    async function loadTrends() {
      setLoading(true);
      try {
        const res = await fetch(`/api/aqi/trends?city=${encodeURIComponent(activeCity.name)}`);
        if (!res.ok) throw new Error('Failed to retrieve analytical dataset.');
        const data = await res.json();
        setTrends(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadTrends();
  }, [activeCity]);

  const activeDataList = trends ? trends[activeRange] : [];

  // Helper colors based on scale
  const getGradientColor = () => {
    if (activeCity.aqi <= 50) return { start: '#10b981', end: '#059669' };
    if (activeCity.aqi <= 100) return { start: '#eab308', end: '#ca8a04' };
    if (activeCity.aqi <= 150) return { start: '#f97316', end: '#ea580c' };
    return { start: '#ef4444', end: '#dc2626' };
  };

  const chartTheme = getGradientColor();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-6" id="analytics-deck">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-extrabold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase">CHRONOLOGICAL GRID</span>
          <h2 className="font-sans text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            Historical Trends & Pollution Analytics
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
            Visualizing diurnal curves and seasonal variations for <b>{activeCity.name}</b>.
          </p>
        </div>

        {/* Time scale filters */}
        <div className="backdrop-blur-md bg-white border border-slate-200/50 dark:border-slate-800 rounded-2xl p-1 flex items-center shadow-sm">
          {(['daily', 'weekly', 'monthly'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setActiveRange(range)}
              id={`analytics-range-${range}`}
              className={`px-4 py-2 text-xs font-bold leading-none tracking-wide rounded-xl uppercase transition-all duration-300 ${
                activeRange === range
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-md'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-96 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 backdrop-blur-md bg-white/40 dark:bg-slate-900/10 flex flex-col items-center justify-center text-slate-400 gap-4">
          <TrendingUp className="h-10 w-10 animate-pulse text-cyan-500" />
          <p className="font-mono text-xs uppercase tracking-widest leading-none">Compiling sensor history records...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Main Chart Box */}
          <div className="lg:col-span-3 h-[420px] rounded-3xl border border-slate-200/50 dark:border-slate-800/50 bg-white/60 dark:bg-slate-900/40 p-6 shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-sans text-xs font-bold tracking-wider uppercase text-slate-850 dark:text-slate-200 leading-none">
                {activeRange === 'daily' && '24-Hour Diurnal Pollutant Scale'}
                {activeRange === 'weekly' && '7-Day Atmospheric AQI Cycle'}
                {activeRange === 'monthly' && '12-Month Seasonal Carbon Concentration'}
              </h4>
              <span className="font-mono text-[9px] text-slate-400 tracking-wide uppercase">Interactive Tooltip Activated</span>
            </div>

            <div className="flex-1 w-full" id="recharts-visual-container">
              <ResponsiveContainer width="100%" height="100%">
                {activeRange === 'daily' ? (
                  <AreaChart data={activeDataList} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={chartTheme.start} stopOpacity={0.4} />
                        <stop offset="95%" stopColor={chartTheme.start} stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800/40" />
                    <XAxis dataKey="time" stroke="#94a3b8" fontSize={9} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        border: 'none',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '11px',
                        fontFamily: 'system-ui'
                      }}
                    />
                    <Area type="monotone" dataKey="aqi" name="Overall AQI" stroke={chartTheme.start} strokeWidth={2} fillOpacity={1} fill="url(#colorAqi)" />
                  </AreaChart>
                ) : (
                  <BarChart data={activeDataList} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800/40" />
                    <XAxis dataKey="time" stroke="#94a3b8" fontSize={9} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderRadius: '12px',
                        color: '#fff',
                        fontSize: '11px',
                        border: 'none'
                      }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                    <Bar dataKey="pm25" name="Fine PM2.5" fill="#22d3ee" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="pm10" name="Coarse PM10" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          {/* Analytics Explanatory Sidebar */}
          <div className="flex flex-col gap-5 justify-between h-full">
            <div className="backdrop-blur-md bg-white/60 dark:bg-slate-900/40 rounded-3xl p-5 border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col justify-between h-full">
              <div>
                <span className="font-mono text-[9px] tracking-wider text-cyan-600 dark:text-cyan-400 block uppercase">METRIC INTERPRETER</span>
                
                {activeRange === 'daily' && (
                  <div className="mt-4 flex flex-col gap-4">
                    <div className="flex gap-2 items-start text-xs">
                      <Hourglass className="h-4.5 w-4.5 text-blue-500 shrink-0" />
                      <div>
                        <h5 className="font-bold text-slate-800 dark:text-white leading-tight">Diurnal Traffic Spikes</h5>
                        <p className="text-slate-400 mt-1 leading-normal text-[10px]">
                          Air index patterns show clear accumulation peaks during commuter rush hours (08:00 and 18:00) when vehicle NOx emissions react with morning humidity traps.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeRange === 'weekly' && (
                  <div className="mt-4 flex flex-col gap-4">
                    <div className="flex gap-2 items-start text-xs">
                      <CalendarRange className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
                      <div>
                        <h5 className="font-bold text-slate-800 dark:text-white leading-tight">Civic Cycling Scales</h5>
                        <p className="text-slate-400 mt-1 leading-normal text-[10px]">
                          Elders and joggers should compare weekday emissions spikes against quieter Sunday lows to dynamically plan long duration cardio workout exposures.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeRange === 'monthly' && (
                  <div className="mt-4 flex flex-col gap-4">
                    <div className="flex gap-2 items-start text-xs">
                      <Activity className="h-4.5 w-4.5 text-rose-500 shrink-0" />
                      <div>
                        <h5 className="font-bold text-slate-800 dark:text-white leading-tight">Seasonal Microclimes</h5>
                        <p className="text-slate-400 mt-1 leading-normal text-[10px]">
                          Winter months usually capture heavy particulate PM2.5 scales closer to the surface due to atmospheric inversion barriers trapping carbon gases.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 border border-cyan-500/10 bg-cyan-500/5 rounded-2xl">
                <div className="flex items-start gap-2">
                  <HelpCircle className="h-4.5 w-4.5 text-cyan-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-sans text-[11px] font-bold text-slate-900 dark:text-white uppercase leading-none">Diagnostic Log</h4>
                    <p className="text-[10px] text-slate-400 leading-normal mt-1.5">
                      Chronological trends automatically clean raw readings via rolling average algorithms.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
