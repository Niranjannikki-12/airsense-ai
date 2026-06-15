import os
import random
import math
from datetime import datetime, timedelta
from typing import List
from fastapi import FastAPI, HTTPException, Query, Depends
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
from dotenv import load_dotenv

from .models import (
    CityAQISchema,
    PollutantsSchema,
    AnalyticsResponse,
    TrendDataPoint,
    ForecastDataPoint,
    ChatRequest,
    ChatResponse,
    ChatMessagePayload
)

load_dotenv()

app = FastAPI(
    title="AirSense AI - API Service",
    description="Futuristic AQI Visualizer and Forecasting API with AI Recommendations",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Gemini SDK
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY and GEMINI_API_KEY != "MY_GEMINI_API_KEY":
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        print("FastAPI: Gemini SDK loaded successfully.")
    except Exception as e:
        print(f"FastAPI: Failed to configure Gemini: {e}")

# Initial static dataset of monitored cities
CITIES_DB = [
    { "id": "los-angeles", "name": "Los Angeles", "country": "United States", "lat": 34.0522, "lng": -118.2437, "aqi": 65, "pm25": 18.4, "pm10": 28.1, "co": 0.4, "no2": 12.5, "o3": 42.1, "temp": 24, "humidity": 45, "windSpeed": 8, "condition": "Sunny" },
    { "id": "new-delhi", "name": "New Delhi", "country": "India", "lat": 28.6139, "lng": 77.2090, "aqi": 185, "pm25": 120.5, "pm10": 195.0, "co": 2.1, "no2": 45.3, "o3": 72.8, "temp": 36, "humidity": 62, "windSpeed": 5, "condition": "Hazy" },
    { "id": "london", "name": "London", "country": "United Kingdom", "lat": 51.5074, "lng": -0.1278, "aqi": 42, "pm25": 9.8, "pm10": 15.2, "co": 0.2, "no2": 8.4, "o3": 31.0, "temp": 18, "humidity": 75, "windSpeed": 12, "condition": "Mostly Cloudy" },
    { "id": "tokyo", "name": "Tokyo", "country": "Japan", "lat": 35.6762, "lng": 139.6503, "aqi": 35, "pm25": 7.5, "pm10": 12.1, "co": 0.1, "no2": 6.2, "o3": 28.4, "temp": 22, "humidity": 55, "windSpeed": 7, "condition": "Clear" },
    { "id": "cairo", "name": "Cairo", "country": "Egypt", "lat": 30.0444, "lng": 31.2357, "aqi": 110, "pm25": 38.5, "pm10": 72.3, "co": 0.9, "no2": 24.1, "o3": 56.5, "temp": 32, "humidity": 40, "windSpeed": 14, "condition": "Dusty" },
    { "id": "sydney", "name": "Sydney", "country": "Australia", "lat": -33.8688, "lng": 151.2093, "aqi": 24, "pm25": 4.2, "pm10": 8.9, "co": 0.08, "no2": 3.1, "o3": 18.5, "temp": 19, "humidity": 60, "windSpeed": 10, "condition": "Partly Cloudy" }
]

def resolve_aqi_status(aqi: int) -> str:
    if aqi <= 50: return "good"
    elif aqi <= 100: return "moderate"
    elif aqi <= 150: return "sensitive"
    elif aqi <= 200: return "unhealthy"
    elif aqi <= 300: return "very_unhealthy"
    return "hazardous"


@app.get("/", tags=["Root"])
async def root():
    return {
        "app": "AirSense AI FastAPI Core Engine",
        "status": "Online",
        "timestamp": datetime.utcnow().isoformat()
    }


@app.get("/api/aqi/cities", response_model=List[CityAQISchema], tags=["AQI Data"])
async def get_all_cities():
    results = []
    for c in CITIES_DB:
        results.append(
            CityAQISchema(
                id=c["id"],
                name=c["name"],
                country=c["country"],
                lat=c["lat"],
                lng=c["lng"],
                aqi=c["aqi"],
                status=resolve_aqi_status(c["aqi"]),
                pollutants=PollutantsSchema(
                    pm25=c["pm25"], pm10=c["pm10"], co=c["co"], no2=c["no2"], o3=c["o3"]
                ),
                temp=c["temp"],
                humidity=c["humidity"],
                windSpeed=c["windSpeed"],
                condition=c["condition"],
                timestamp=datetime.utcnow()
            )
        )
    return results


@app.get("/api/aqi/current", response_model=CityAQISchema, tags=["AQI Data"])
async def get_current_aqi(city: str = Query("Los Angeles", description="Name of the target city")):
    city_lower = city.strip().lower()
    found = None
    for c in CITIES_DB:
        if c["name"].lower() == city_lower:
            found = c
            break

    if found:
        return CityAQISchema(
            id=found["id"],
            name=found["name"],
            country=found["country"],
            lat=found["lat"],
            lng=found["lng"],
            aqi=found["aqi"],
            status=resolve_aqi_status(found["aqi"]),
            pollutants=PollutantsSchema(
                pm25=found["pm25"], pm10=found["pm10"], co=found["co"], no2=found["no2"], o3=found["o3"]
            ),
            temp=found["temp"],
            humidity=found["humidity"],
            windSpeed=found["windSpeed"],
            condition=found["condition"],
            timestamp=datetime.utcnow()
        )
    else:
        # Simulate arbitrary query string
        sim_aqi = random.randint(15, 250)
        return CityAQISchema(
            id=city_lower.replace(" ", "-"),
            name=city,
            country="Global Sensor Network",
            lat=40.0 + random.uniform(-10.0, 10.0),
            lng=-100.0 + random.uniform(-20.0, 20.0),
            aqi=sim_aqi,
            status=resolve_aqi_status(sim_aqi),
            pollutants=PollutantsSchema(
                pm25=round(sim_aqi * 0.4 + random.uniform(1.0, 5.0), 1),
                pm10=round(sim_aqi * 0.6 + random.uniform(2.0, 10.0), 1),
                co=round(sim_aqi * 0.008 + random.uniform(0.05, 0.15), 2),
                no2=round(sim_aqi * 0.25 + random.uniform(1.0, 4.0), 1),
                o3=round(sim_aqi * 0.3 + random.uniform(1.0, 5.0), 1)
            ),
            temp=random.randint(15, 34),
            humidity=random.randint(35, 80),
            windSpeed=random.randint(4, 25),
            condition="Hazy" if sim_aqi > 115 else random.choice(["Sunny", "Clear", "Partly Cloudy"]),
            timestamp=datetime.utcnow()
        )


@app.get("/api/aqi/forecast", response_model=List[ForecastDataPoint], tags=["AQI Data"])
async def get_forecast(city: str = Query("Los Angeles")):
    city_lower = city.strip().lower()
    base_aqi = 65
    for c in CITIES_DB:
        if c["name"].lower() == city_lower:
            base_aqi = c["aqi"]
            break

    forecast = []
    base_date = datetime.utcnow()
    for i in range(5):
        day_date = base_date + timedelta(days=i)
        day_name = "Today" if i == 0 else day_date.strftime("%A")
        
        sim_offset = math.sin(i * 1.5) * 12 + random.uniform(-6, 6)
        fc_aqi = max(10, int(base_aqi + sim_offset))
        
        forecast.append(
            ForecastDataPoint(
                day=day_name,
                aqi=fc_aqi,
                temp=round(22.0 + random.uniform(-4, 4), 1),
                status=resolve_aqi_status(fc_aqi)
            )
        )
    return forecast


@app.get("/api/aqi/trends", response_model=AnalyticsResponse, tags=["AQI Data"])
async def get_trends(city: str = Query("Los Angeles")):
    city_lower = city.strip().lower()
    base_aqi = 75
    for c in CITIES_DB:
        if c["name"].lower() == city_lower:
            base_aqi = c["aqi"]
            break

    # 1. Daily (24 hours)
    daily = []
    for i in range(24):
        hour = (datetime.utcnow().hour - (23 - i)) % 24
        val = max(10, int(base_aqi + math.sin(i / 3) * 15 + random.uniform(-5, 5)))
        daily.append(
            TrendDataPoint(time=f"{hour:02d}:00", aqi=val, pm25=round(val * 0.4, 1), pm10=round(val * 0.6, 1))
        )

    # 2. Weekly (7 Days)
    days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    current_day = datetime.utcnow().weekday()
    weekly = []
    for i in range(7):
        day_name = days[(current_day - (6 - i)) % 7]
        val = max(12, int(base_aqi + math.cos(i / 1.5) * 25 + random.uniform(-8, 8)))
        weekly.append(
            TrendDataPoint(time=day_name, aqi=val, pm25=round(val * 0.4, 1), pm10=round(val * 0.6, 1))
        )

    # 3. Monthly (12 Months)
    months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    current_month = datetime.utcnow().month - 1
    monthly = []
    for i in range(12):
        month_name = months[(current_month - (11 - i)) % 12]
        seasonal = math.sin((i / 12) * math.PI * 2) * 35
        val = max(15, int(base_aqi + seasonal + random.uniform(-10, 10)))
        monthly.append(
            TrendDataPoint(time=month_name, aqi=val, pm25=round(val * 0.4, 1), pm10=round(val * 0.6, 1))
        )

    return AnalyticsResponse(daily=daily, weekly=weekly, monthly=monthly)


@app.post("/api/chat", response_model=ChatResponse, tags=["AI Bot"])
async def chat_assistant(payload: ChatRequest):
    if not payload.messages:
        raise HTTPException(status_code=400, detail="No prompt provided.")

    latest_msg = payload.messages[-1].text
    
    # 1. Attempt genuine Gemini call if configured
    if GEMINI_API_KEY and GEMINI_API_KEY != "MY_GEMINI_API_KEY":
        try:
            model = genai.GenerativeModel(
                'gemini-1.5-flash', # Or another supported model
                system_instruction="You are AirSense Assistant, a premium air quality intelligence bot."
            )
            response = model.generate_content(latest_msg)
            return ChatResponse(
                id=f"msg_{random.randint(10000, 99999)}",
                role="assistant",
                text=response.text,
                timestamp=datetime.utcnow()
            )
        except Exception as err:
            print(f"FastAPI: Gemini request failed: {err}")

    # 2. Rule-based offline fallbacks
    query = latest_msg.lower()
    fallback_text = ""
    if "aqi" in query or "index" in query:
        fallback_text = (
            "**Air Quality Index (AQI)** is a dynamic scale ranging from 0 to 500, communicating safety metrics.\n"
            "* Good (0-50): Clean air, zero restrictions.\n"
            "* Moderate (51-100): Safe, susceptible subjects must monitor symptoms.\n"
            "* Harmful (101+): Protective equipment like N95 masks is advised."
        )
    elif "pm2.5" in query or "pm25" in query:
        fallback_text = (
            "**PM2.5** is Fine Particulate Matter measuring <= 2.5 microns. "
            "Because they bypass natural pulmonary blockers, they enter the bloodstream to cause acute fatigue and respiratory stress."
        )
    else:
        fallback_text = (
            "Greetings! I am the AirSense FastAPI Environmental Assistant. "
            "Ask me about PM2.5 particle impacts, Ozone warnings, mask models, or indoor air filtration."
        )

    return ChatResponse(
        id=f"msg_fallback_{random.randint(10000, 99999)}",
        role="assistant",
        text=f"*FastAPI Offline Mode Note:* \n\n{fallback_text}",
        timestamp=datetime.utcnow()
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
