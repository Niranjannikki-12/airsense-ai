export type AQIStatus = 'good' | 'moderate' | 'sensitive' | 'unhealthy' | 'very_unhealthy' | 'hazardous';

export interface Pollutants {
  pm25: number; // µg/m³
  pm10: number; // µg/m³
  co: number;   // mg/m³
  no2: number;  // µg/m³
  o3: number;   // µg/m³
}

export interface CityAirQuality {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  aqi: number;
  status: AQIStatus;
  pollutants: Pollutants;
  timestamp: string;
  temp: number;
  humidity: number;
  windSpeed: number;
  condition: string;
}

export interface HistoricalDataPoint {
  time: string;
  aqi: number;
  pm25: number;
  pm10: number;
}

export interface ForecastDataPoint {
  day: string;
  aqi: number;
  temp: number;
  status: AQIStatus;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface HealthRecommendation {
  status: AQIStatus;
  range: string;
  color: string;
  bgClass: string;
  textClass: string;
  description: string;
  generalAdvice: string;
  outdoorActivities: string;
  sensitiveGroups: string;
  protectiveMeasures: string[];
}
