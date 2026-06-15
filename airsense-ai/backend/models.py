from pydantic import BaseModel, Field
from typing import List, Dict, Optional
from datetime import datetime

class PollutantsSchema(BaseModel):
    pm25: float = Field(..., description="PM2.5 concentration in µg/m³")
    pm10: float = Field(..., description="PM10 concentration in µg/m³")
    co: float = Field(..., description="CO concentration in mg/m³")
    no2: float = Field(..., description="NO2 concentration in µg/m³")
    o3: float = Field(..., description="O3 concentration in µg/m³")

class WeatherSchema(BaseModel):
    temp: float
    humidity: float
    windSpeed: float
    condition: str

class CityAQISchema(BaseModel):
    id: str
    name: str
    country: str
    lat: float
    lng: float
    aqi: int
    status: str
    pollutants: PollutantsSchema
    temp: float
    humidity: float
    windSpeed: float
    condition: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class TrendDataPoint(BaseModel):
    time: str
    aqi: int
    pm25: float
    pm10: float

class AnalyticsResponse(BaseModel):
    daily: List[TrendDataPoint]
    weekly: List[TrendDataPoint]
    monthly: List[TrendDataPoint]

class ForecastDataPoint(BaseModel):
    day: str
    aqi: int
    temp: float
    status: str

class ChatMessagePayload(BaseModel):
    role: str
    text: str

class ChatRequest(BaseModel):
    messages: List[ChatMessagePayload]

class ChatResponse(BaseModel):
    id: str
    role: str
    text: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
