import { useEffect, useRef, useState, FormEvent } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Search, Compass, ShieldAlert, Layers } from 'lucide-react';
import { CityAirQuality } from '../types';

interface PollutionMapProps {
  cities: CityAirQuality[];
  onSelectCity: (cityName: string) => void;
  activeCity: CityAirQuality;
}

export default function PollutionMap({ cities, onSelectCity, activeCity }: PollutionMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const circlesRef = useRef<L.Circle[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSimulatingLocation, setIsSimulatingLocation] = useState(false);

  // AQI color boundaries mapper
  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return { title: 'Good', stroke: '#10b981', bg: '#effdf5' };
    if (aqi <= 100) return { title: 'Moderate', stroke: '#eab308', bg: '#fffbeb' };
    if (aqi <= 150) return { title: 'Sensitive', stroke: '#f97316', bg: '#fff7ed' };
    if (aqi <= 200) return { title: 'Unhealthy', stroke: '#ef4444', bg: '#fef2f2' };
    if (aqi <= 300) return { title: 'Very Unhealthy', stroke: '#a855f7', bg: '#faf5ff' };
    return { title: 'Hazardous', stroke: '#991b1b', bg: '#fff1f2' };
  };

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Create map instance centered on active city
    const map = L.map(mapContainerRef.current, {
      center: [activeCity.lat, activeCity.lng],
      zoom: 4,
      zoomControl: true,
      scrollWheelZoom: true
    });

    // Elegant dark scale tile provider (fits the glassmorphic futuristic theme)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors © CARTO'
    }).addTo(map);

    mapInstanceRef.current = map;

    // Hack: trigger resize standard fix
    setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update center when active city changes externally
  useEffect(() => {
    if (mapInstanceRef.current && activeCity) {
      mapInstanceRef.current.setView([activeCity.lat, activeCity.lng], 6);
    }
  }, [activeCity]);

  // Render Markers and Pollution Heat Circles
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear previous markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    // Clear previous heat zone circles
    circlesRef.current.forEach(c => c.remove());
    circlesRef.current = [];

    // Draw cities and heat zones
    cities.forEach(city => {
      const helper = getAQIColor(city.aqi);

      // Create beautiful custom HTML-based pulsing indicator pin
      const pulseHtml = `
        <div class="relative flex items-center justify-center">
          <div class="absolute w-10 h-10 rounded-full animate-ping opacity-45" style="background-color: ${helper.stroke}"></div>
          <div class="relative w-9 h-9 rounded-full border-2 border-white flex flex-col items-center justify-center text-slate-900 font-sans shadow-lg cursor-pointer transform hover:scale-110 duration-200" style="background-color: ${helper.stroke}">
            <span class="text-xs font-black tracking-tight text-white leading-none">${city.aqi}</span>
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: pulseHtml,
        className: 'custom-leaflet-pulsar',
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      // Bind click triggers back to app state to trigger active city update
      const marker = L.marker([city.lat, city.lng], { icon: customIcon })
        .addTo(map)
        .bindPopup(`
          <div class="p-2 font-sans dark:text-slate-900 leading-normal" style="min-width: 140px">
            <h4 class="font-extrabold text-sm m-0">${city.name}</h4>
            <p class="text-[10px] text-slate-500 m-0 uppercase">${city.country}</p>
            <div class="mt-2 text-xs font-bold leading-none">AQI Score: <span style="color: ${helper.stroke}">${city.aqi}</span></div>
            <p class="text-[9px] text-slate-600 mt-1">PM2.5: ${city.pollutants.pm25} µg/m³</p>
          </div>
        `);

      marker.on('click', () => {
        onSelectCity(city.name);
      });

      markersRef.current.push(marker);

      // Render heat zones overlay (radius based on the particulate scale)
      const circleRadius = city.aqi * 1200; // calibrated scale
      const circle = L.circle([city.lat, city.lng], {
        color: helper.stroke,
        fillColor: helper.stroke,
        fillOpacity: 0.15,
        radius: circleRadius,
        stroke: true,
        weight: 1.5
      }).addTo(map);

      circlesRef.current.push(circle);
    });
  }, [cities]);

  // Search Submit
  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const matched = cities.find(c => c.name.toLowerCase().includes(searchQuery.toLowerCase().trim()));
    if (matched) {
      onSelectCity(matched.name);
      setErrorMessage('');
      setSearchQuery('');
    } else {
      // Simulate/trigger temporary alert
      onSelectCity(searchQuery.trim());
      setErrorMessage('');
      setSearchQuery('');
    }
  };

  // Locate Current Position Simulated
  const handleSimulateLocation = () => {
    setIsSimulatingLocation(true);
    setTimeout(() => {
      // Simulate coordinates for current locator
      if (mapInstanceRef.current) {
        const randomLat = 37.7749 + (Math.random() * 2 - 1);
        const randomLng = -122.4194 + (Math.random() * 2 - 1);
        mapInstanceRef.current.setView([randomLat, randomLng], 9);
        
        onSelectCity("San Francisco Workspace");
      }
      setIsSimulatingLocation(false);
    }, 1200);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 flex flex-col gap-6">
      
      {/* Title & Toolbar Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-extrabold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase">SPATIAL DECK</span>
          <h2 className="font-sans text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            Interactive Pollution Microclimate Map
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
            Global air concentration overlay mapping local hotbeds, thermal winds, and particulate concentrations.
          </p>
        </div>

        {/* Toolbar Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Locating Trigger */}
          <button
            onClick={handleSimulateLocation}
            disabled={isSimulatingLocation}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-sans font-bold text-xs rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 disabled:opacity-50 transition-all duration-300 shadow-md"
            id="map-locate-btn"
          >
            <Compass className={`h-4 w-4 ${isSimulatingLocation ? 'animate-spin' : ''}`} />
            {isSimulatingLocation ? 'Acquiring GPS Signal...' : 'Locate Current Position'}
          </button>

          {/* Search box form */}
          <form onSubmit={handleSearch} className="relative flex items-center-center">
            <input
              id="map-city-search"
              type="text"
              placeholder="Search city/coordinates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 font-sans font-medium text-xs w-56 shadow-inner focus:outline-none focus:border-cyan-500"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-450 dark:text-slate-400" />
          </form>
        </div>
      </div>

      {errorMessage && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-xs font-mono">
          {errorMessage}
        </div>
      )}

      {/* Main Map Box */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Real-time map viewport */}
        <div className="lg:col-span-3 h-[450px] rounded-3xl overflow-hidden border border-slate-200/50 dark:border-slate-800/50 shadow-2xl relative">
          <div ref={mapContainerRef} className="w-full h-full z-0" id="leaflet-map-element" />
          
          {/* Map Overlay Indicator Panel */}
          <div className="absolute bottom-4 left-4 backdrop-blur-md bg-slate-950/80 border border-slate-805 text-white p-3 rounded-2xl shadow-lg z-10 flex flex-col gap-1.5 min-w-[120px]">
            <p className="font-mono text-[9px] tracking-wider text-slate-400 mb-1 flex items-center gap-1">
              <Layers className="h-3 w-3" />
              AQI SCALE COLOR
            </p>
            <div className="flex items-center gap-2 text-[10px]">
              <div className="w-3 h-3 rounded bg-[#10b981]" /> Good (0-50)
            </div>
            <div className="flex items-center gap-2 text-[10px]">
              <div className="w-3 h-3 rounded bg-[#eab308]" /> Moderate (51-100)
            </div>
            <div className="flex items-center gap-2 text-[10px]">
              <div className="w-3 h-3 rounded bg-[#f97316]" /> Sensitive (101-150)
            </div>
            <div className="flex items-center gap-2 text-[10px]">
              <div className="w-3 h-3 rounded bg-[#ef4444]" /> Unhealthy (151-200)
            </div>
            <div className="flex items-center gap-2 text-[10px]">
              <div className="w-3 h-3 rounded bg-[#a855f7]" /> Hazardous (201+)
            </div>
          </div>
        </div>

        {/* Map Companion Details Panel */}
        <div className="flex flex-col gap-5 justify-between">
          <div className="backdrop-blur-md bg-white/60 dark:bg-slate-900/40 rounded-3xl p-5 border border-slate-200/50 dark:border-slate-800/50 shadow-xl flex flex-col justify-between h-full">
            <div>
              <span className="font-mono text-[9px] tracking-wider text-cyan-600 dark:text-cyan-400 block uppercase">NODE HIGHLIGHT</span>
              <h3 className="font-sans text-lg font-extrabold text-slate-950 dark:text-white mt-1 leading-none">{activeCity.name}</h3>
              <p className="font-mono text-[10px] text-slate-400 uppercase mt-1">{activeCity.country}</p>

              {/* Status details segment */}
              <div className="mt-5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-900 flex flex-col gap-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] text-slate-400">INDEX SCORE</span>
                  <span className="font-sans text-2xl font-black text-slate-900 dark:text-white">{activeCity.aqi}</span>
                </div>
                
                <div className="h-2 rounded-full w-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500" 
                    style={{ width: `${Math.min(100, (activeCity.aqi / 300) * 100)}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1">
                  <span>PM2.5: <b>{activeCity.pollutants.pm25}</b></span>
                  <span>O₃: <b>{activeCity.pollutants.o3}</b></span>
                </div>
              </div>
            </div>

            <div className="mt-5 p-4 border border-cyan-500/10 bg-cyan-500/5 rounded-2xl">
              <div className="flex items-start gap-2">
                <ShieldAlert className="h-4.5 w-4.5 text-cyan-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans text-[11px] font-bold text-slate-900 dark:text-white uppercase leading-none">Sensor Health</h4>
                  <p className="text-[10px] text-slate-400 leading-normal mt-1.5">
                    Sensor status is calibrated. Solar panel charges and laser diagnostics are operating inside standard protocols.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
