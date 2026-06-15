import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Custom Inline CORS Header Middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  next();
});

// Initialize Gemini Client
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY') {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    console.log('Gemini API initialized successfully.');
  } catch (err) {
    console.error('Failed to initialize Gemini API:', err);
  }
}

// In-Memory Database for demonstration
const cities = [
  { id: 'los-angeles', name: 'Los Angeles', country: 'United States', lat: 34.0522, lng: -118.2437, aqi: 65, pollutants: { pm25: 18.4, pm10: 28.1, co: 0.4, no2: 12.5, o3: 42.1 }, temp: 24, humidity: 45, windSpeed: 8, condition: 'Sunny' },
  { id: 'new-delhi', name: 'New Delhi', country: 'India', lat: 28.6139, lng: 77.2090, aqi: 185, pollutants: { pm25: 120.5, pm10: 195.0, co: 2.1, no2: 45.3, o3: 72.8 }, temp: 36, humidity: 62, windSpeed: 5, condition: 'Hazy' },
  { id: 'london', name: 'London', country: 'United Kingdom', lat: 51.5074, lng: -0.1278, aqi: 42, pollutants: { pm25: 9.8, pm10: 15.2, co: 0.2, no2: 8.4, o3: 31.0 }, temp: 18, humidity: 75, windSpeed: 12, condition: 'Mostly Cloudy' },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', lat: 35.6762, lng: 139.6503, aqi: 35, pollutants: { pm25: 7.5, pm10: 12.1, co: 0.1, no2: 6.2, o3: 28.4 }, temp: 22, humidity: 55, windSpeed: 7, condition: 'Clear' },
  { id: 'cairo', name: 'Cairo', country: 'Egypt', lat: 30.0444, lng: 31.2357, aqi: 110, pollutants: { pm25: 38.5, pm10: 72.3, co: 0.9, no2: 24.1, o3: 56.5 }, temp: 32, humidity: 40, windSpeed: 14, condition: 'Dusty' },
  { id: 'sydney', name: 'Sydney', country: 'Australia', lat: -33.8688, lng: 151.2093, aqi: 24, pollutants: { pm25: 4.2, pm10: 8.9, co: 0.08, no2: 3.1, o3: 18.5 }, temp: 19, humidity: 60, windSpeed: 10, condition: 'Partly Cloudy' },
  { id: 'beijing', name: 'Beijing', country: 'China', lat: 39.9042, lng: 116.4074, aqi: 142, pollutants: { pm25: 58.2, pm10: 108.5, co: 1.3, no2: 31.8, o3: 65.2 }, temp: 28, humidity: 50, windSpeed: 6, condition: 'Overcast' },
  { id: 'mexico-city', name: 'Mexico City', country: 'Mexico', lat: 19.4326, lng: -99.1332, aqi: 125, pollutants: { pm25: 45.1, pm10: 82.4, co: 1.2, no2: 26.5, o3: 61.3 }, temp: 23, humidity: 48, windSpeed: 9, condition: 'Partly Cloudy' }
];

// Determine AQI Status
function getStatus(aqi: number) {
  if (aqi <= 50) return 'good';
  if (aqi <= 100) return 'moderate';
  if (aqi <= 150) return 'sensitive';
  if (aqi <= 200) return 'unhealthy';
  if (aqi <= 300) return 'very_unhealthy';
  return 'hazardous';
}

// REST APIs
app.get('/api/aqi/cities', (req, res) => {
  const result = cities.map(c => ({
    ...c,
    status: getStatus(c.aqi)
  }));
  res.json(result);
});

app.get('/api/aqi/current', (req, res) => {
  const cityName = req.query.city as string || 'Los Angeles';
  const found = cities.find(c => c.name.toLowerCase() === cityName.toLowerCase());
  
  if (found) {
    res.json({ ...found, status: getStatus(found.aqi) });
  } else {
    // Generate simulated fresh city data
    const simulatedAqi = Math.floor(Math.random() * 220) + 15;
    const responseData = {
      id: cityName.toLowerCase().replace(/\s+/g, '-'),
      name: cityName,
      country: 'Global Sensor Network',
      lat: 40.0 + (Math.random() * 20 - 10),
      lng: -100.0 + (Math.random() * 40 - 20),
      aqi: simulatedAqi,
      status: getStatus(simulatedAqi),
      pollutants: {
        pm25: Number((simulatedAqi * 0.4 + Math.random() * 10).toFixed(1)),
        pm10: Number((simulatedAqi * 0.6 + Math.random() * 15).toFixed(1)),
        co: Number((simulatedAqi * 0.008 + Math.random() * 0.2).toFixed(2)),
        no2: Number((simulatedAqi * 0.25 + Math.random() * 5).toFixed(1)),
        o3: Number((simulatedAqi * 0.3 + Math.random() * 8).toFixed(1))
      },
      temp: Math.floor(Math.random() * 15) + 15,
      humidity: Math.floor(Math.random() * 40) + 40,
      windSpeed: Math.floor(Math.random() * 15) + 3,
      condition: simulatedAqi > 120 ? 'Hazy' : ['Sunny', 'Clear', 'Partly Cloudy'][Math.floor(Math.random() * 3)],
      timestamp: new Date().toISOString()
    };
    res.json(responseData);
  }
});

// Analytics Trends Endpoint
app.get('/api/aqi/trends', (req, res) => {
  const cityName = req.query.city as string || 'Los Angeles';
  const found = cities.find(c => c.name.toLowerCase() === cityName.toLowerCase());
  const baseAqi = found ? found.aqi : 75;

  // Generate Daily Trends (past 24 hours)
  const daily = Array.from({ length: 24 }).map((_, i) => {
    const hour = (new Date().getHours() - (23 - i) + 24) % 24;
    const variation = Math.sin(i / 3) * 15 + (Math.random() * 10 - 5);
    const aqi = Math.max(10, Math.round(baseAqi + variation));
    return {
      time: `${hour.toString().padStart(2, '0')}:00`,
      aqi,
      pm25: Number((aqi * 0.4).toFixed(1)),
      pm10: Number((aqi * 0.6).toFixed(1))
    };
  });

  // Generate Weekly Trends (past 7 days)
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const currentDayIndex = new Date().getDay();
  const weekly = Array.from({ length: 7 }).map((_, i) => {
    const dayName = days[(currentDayIndex - (6 - i) + 7) % 7];
    const variation = Math.cos(i / 1.5) * 25 + (Math.random() * 16 - 8);
    const aqi = Math.max(12, Math.round(baseAqi + variation));
    return {
      time: dayName,
      aqi,
      pm25: Number((aqi * 0.4).toFixed(1)),
      pm10: Number((aqi * 0.6).toFixed(1))
    };
  });

  // Generate Monthly Trends (past 12 months)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonthIndex = new Date().getMonth();
  const monthly = Array.from({ length: 12 }).map((_, i) => {
    const monthName = months[(currentMonthIndex - (11 - i) + 12) % 12];
    const seasonalModifier = Math.sin((i / 12) * Math.PI * 2) * 35; // winter/summer simulation
    const variation = seasonalModifier + (Math.random() * 20 - 10);
    const aqi = Math.max(15, Math.round(baseAqi + variation));
    return {
      time: monthName,
      aqi,
      pm25: Number((aqi * 0.4).toFixed(1)),
      pm10: Number((aqi * 0.6).toFixed(1))
    };
  });

  res.json({ daily, weekly, monthly });
});

// Forecast Endpoint
app.get('/api/aqi/forecast', (req, res) => {
  const cityName = req.query.city as string || 'Los Angeles';
  const found = cities.find(c => c.name.toLowerCase() === cityName.toLowerCase());
  const baseAqi = found ? found.aqi : 65;

  const weekday = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayIndex = new Date().getDay();

  const forecast = Array.from({ length: 5 }).map((_, i) => {
    const dayName = i === 0 ? 'Today' : weekday[(todayIndex + i) % 7];
    const variation = Math.sin(i * 1.5) * 12 + (Math.random() * 12 - 6);
    const forecastAqi = Math.max(10, Math.round(baseAqi + variation));
    
    let status = 'good';
    if (forecastAqi > 50) status = 'moderate';
    if (forecastAqi > 100) status = 'sensitive';
    if (forecastAqi > 150) status = 'unhealthy';
    if (forecastAqi > 200) status = 'very_unhealthy';
    if (forecastAqi > 300) status = 'hazardous';

    return {
      day: dayName,
      aqi: forecastAqi,
      temp: Math.floor(Math.random() * 8) + (found ? found.temp - 4 : 20),
      status
    };
  });

  res.json(forecast);
});

// Intelligent AI Chat Endpoint using Gemini SDK
app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages field is required and must be an array.' });
  }

  const latestUserMsg = messages[messages.length - 1];
  if (!latestUserMsg || !latestUserMsg.text) {
    return res.status(400).json({ error: 'No active user query provided.' });
  }

  const userQuery = latestUserMsg.text;

  // Format historical conversation context for Gemini
  // Ensure we fall back if no Gemini client is initialized
  if (ai) {
    try {
      const chatHistoryPrompt = messages.map(m => {
        const speaker = m.role === 'user' ? 'User' : 'AirSense Assistant';
        return `${speaker}: ${m.text}`;
      }).join('\n');

      const fullPrompt = `The user is interacting with the AirSense AI system. Answering the latest user query while considering preceding history.
      
Conversation History:
${chatHistoryPrompt}

Latest User Query: "${userQuery}"`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: fullPrompt,
        config: {
          systemInstruction: 'You are AirSense Assistant, a cyber-scientific environmental intelligence and smart air quality advisor. Provide clear, direct, and actionable explanations about PM2.5, PM10, AQI levels, ozone levels, respiratory health protections, actions to take based on status, and environmental questions. Format your reply elegant and rich using clean Markdown. Keep paragraphs concise, professional, and readable (never cite files or local port details).',
          temperature: 0.7,
        }
      });

      const replyText = response.text || 'I analyzed the air quality metrics, but could not formulate a response. Please try again.';
      return res.json({
        id: Math.random().toString(36).substring(7),
        role: 'assistant',
        text: replyText,
        timestamp: new Date().toISOString()
      });
    } catch (err: any) {
      console.error('Gemini API Error, falling back to rule engine:', err.message);
    }
  }

  // Fallback Rule-Based Response Engine for fully functional offline behavior
  const query = userQuery.toLowerCase();
  let text = '';

  if (query.includes('aqi') || query.includes('index') || query.includes('what is')) {
    text = `**Air Quality Index (AQI)** is a system used by government agencies to communicate how clean or polluted the air currently is, and what consolidated health effects might be. 
    
It scales from **0 to 500**:
* **0–50 (Good)**: Air quality is cooperative and possesses minimal health hazards.
* **51–100 (Moderate)**: Satisfactory air, although some sensitive groups should monitor symptoms.
* **101–150 (Unhealthy for Sensitive Groups)**: Children, elderly, and those with lung/heart disease may experience discomfort.
* **151–200 (Unhealthy)**: Active members of the general public may feel negative respiratory effects.
* **201–300 (Very Unhealthy)**: Health alerts. Limit outdoor exposures completely.
* **301+ (Hazardous)**: Health emergency. Use air purifiers and wear heavy masks (N95).`;
  } else if (query.includes('pm2.5') || query.includes('pm25')) {
    text = `**PM2.5** refers to *Fine Particulate Matter* that are 2.5 micrometers in diameter or smaller (about 30 times thinner than a single strand of human hair).

**Health Impact and Sources:**
* **Key Hazards**: Because they are microscopically tiny, they bypass standard nasal filters and travel ultra-deep into your lungs, entering the bloodstream directly.
* **Common Symptoms**: Eye/throat irritation, coughing, chest tightness, and accelerated asthma risks.
* **Primary Sources**: Vehicle combustion engines, industrial smokestacks, forest wildfires, and residential wood-burning.`;
  } else if (query.includes('pm10')) {
    text = `**PM10** represents *Coarse Particulate Matter* that are between 2.5 and 10 micrometers in diameter.

Unlike PM2.5, these particles can be caught by the respiratory tract, but still pose considerable risks:
* **Primary Sources**: Construction sites, windblown dust from agriculture, landfills, unpaved roads, and sea spray.
* **Direct Symptoms**: Significant respiratory system irritation, aggravate asthma, and cause breathing strain. Outdoor workers should wear protective clothing during dusty periods.`;
  } else if (query.includes('mask') || query.includes('n95') || query.includes('protect')) {
    text = `To defend yourself against hostile air pollution spikes, follow these clinical precautions:
    
1. **N95/KN95 Respirator**: Standard surgical or cloth masks do **not** filter out microscopic PM2.5 particles. Wear a well-fitting respirator when index values climb over **100**.
2. **HEPA Air Purifiers**: Deploy a certified HEPA air purification unit inside your workspace or home to circulate pollution-free indoor air.
3. **Seal Vent Openings**: Set your car climate controls to *Recirculate Mode* rather than drawing in external air, and close any outdoor-facing windows.
4. **Reschedule Cardio Workout**: Postpone outdoor jogs or bike commutes until AQI returns below **50**, or shift to indoor treadmill exercises.`;
  } else if (query.includes('ozone') || query.includes('o3')) {
    text = `Ground-level **Ozone (O3)** (often referred to as smog) is not emitted directly but formed via chemical reactions:

* **Trigger**: Oxides of Nitrogen (NOx) combine with Volatile Organic Compounds (VOCs) in intense sunlight/warm temperatures.
* **Symptoms**: Severe throat scratchiness, wheezing, chest pain, and temporary lung capacity compression.
* **Peak Times**: Ground-level ozone usually peaks in warm summer afternoons. Limit outdoor sports during high-heat periods.`;
  } else {
    text = `Welcome to **AirSense AI**. I am your dedicated environmental support assistant. 

Based on your prompt, here is what I can assist with:
* Explaining key air pollutants like **PM2.5, PM10, NOx, Ozone (O3), or Carbon Monoxide (CO)**.
* Giving personalized health recommendations and workout advice for active communities or sensitive groups.
* Directing you on heavy mask options, HEPA filters, and ventilation controls.

*Please feel free to ask a specific question, or describe your current physical symptoms to receive scientific guidance!*`;
  }

  return res.json({
    id: Math.random().toString(36).substring(7),
    role: 'assistant',
    text: `*System Note: Serving localized environmental data fallback. Connect your Gemini API Key in the Settings panel for infinite dynamic intelligence.* \n\n${text}`,
    timestamp: new Date().toISOString()
  });
});

// Setup Vite Dev Middleware in Development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware registered for development.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Serving production static assets from dist/.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AirSense AI full-stack container running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
