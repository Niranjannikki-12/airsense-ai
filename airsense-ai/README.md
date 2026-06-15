# AirSense AI 💨🤖
> Real-time AI-Powered Air Quality Monitoring, Spatial Heat-zones Mapping, and Respiratory Prognostics Engine.

---

## 🌌 Overview

**AirSense AI** is a futuristic full-stack SaaS platform designed to stream Atmospheric Sensor Grids, visually represent critical toxic pockets (coarse dust, fine particles, exhaust), and provide personalized clinical advisories powered by Google Gemini LLM cognition.

### Key Capabilities
- 🎛️ **Dual-Architecture Layout**: Features a high-speed React + Express full-stack configuration to power live Cloud Run preview sessions, coupled with a secondary, production-ready **FastAPI + MongoDB** assembly under `/backend` for enterprise release.
- 🌫️ **Comprehensive Sensory Ingest**: Reads levels for fine particualte matter (**PM2.5**), coarse dust (**PM10**), Carbon Monoxide (**CO**), Nitrogen Dioxide (**NO₂**), and Ground-level Ozone (**O₃**).
- 🗺️ **Interactive Heat Mapping**: Employs Leaflet mapping engine with glowing custom markers and overlay boundary circles displaying localized particulate traps.
- 📈 **Chronological Trends**: Beautiful analytic charts designed in Recharts rendering hourly diurnal patterns, weekly cycles, and monthly seasonal curves.
- 🧠 **AirSense Assistant**: Intelligent environmental consultant driven by **Gemini-3.5-Flash** delivering medical precautions, HEPA filtering guidelines, activity thresholds, and mask suggestions (including N95 thresholds).

---

## 📁 Repository Directory Structure

The directory is clean, modular, and splits types:

```markdown
├── .env.example                        # Blueprint configuration variables
├── index.html                          # Application loader core
├── metadata.json                       # Cloud Run applet permissions
├── package.json                        # Frontend & Express node dependencies
├── server.ts                           # Operational Express + Vite Server
├── tsconfig.json                       # TS compilers
├── vite.config.ts                      # React builders
├── src/
│   ├── main.tsx                        # Entry root trigger
│   ├── App.tsx                         # Core state coordinator (reacting to routing & theme)
│   ├── index.css                       # Aesthetic styling with "Outfit" & "JetBrains Mono"
│   ├── types.ts                        # Unified TypeScript Models & Interfaces
│   └── components/
│       ├── Navbar.tsx                  # Floating glassmorphic navigation with Dark/Light trigger
│       ├── LandingPage.tsx             # Immersive portfolio-ready introduction with micro-grids & CTAs
│       ├── Dashboard.tsx               # Primary score meters, dynamic radial gauges, and weather bands
│       ├── PollutionMap.tsx            # Custom Leaflet markers, search controls, and locator triggers
│       ├── HealthRecommendationPanel.tsx # Clinical warnings & actions mapped to AQI divisions
│       └── AIChatAssistant.tsx         # Conversation bubble thread connected to Gemini API Gateway
└── backend/                            # Secondary Enterprise Python Environment
    ├── main.py                         # FastAPI operational endpoint module
    ├── database.py                     # Motor (MongoDB) ODM connection driver setup
    ├── models.py                       # Pydantic validation structures
    └── requirements.txt                # Python backend dependencies
```

---

## ⚙️ Environment Variables Selection (`.env`)

Initialize your local cluster configuration by cloning `.env.example` into a local `.env`:

```bash
# GEMINI_API_KEY: Mandated for AirSense assistant speech and cognitive processes
GEMINI_API_KEY="YOUR_GOOGLE_GEMINI_API_KEY"

# APP_URL: Standard locator pointing back to self (provided dynamically in Cloud Run)
APP_URL="http://localhost:3000"

# MONGODB_URL: Connection string required for the secondary FastAPI environment
MONGODB_URL="mongodb://localhost:27017"
```

---

## 🚀 Express Preview Application Setup

Our deployment configuration runs Express and Vite as a single unified bundle on Port 3000, avoiding complex cross-origin cookies or separate backend startups.

### 1. Installation & Local Development
Execute packages loading and trigger the development server:
```bash
# 1. Install dependencies
npm install

# 2. Boot Express + tsx server (Port 3000)
npm run dev
```

### 2. Compile to Standalone Production Bundle
To compile frontend static files alongside CJS backend files:
```bash
# Compile and package server.ts into dist/server.cjs
npm run build

# Boot the consolidated app instantly
npm run start
```

---

## 🐍 Python FastAPI Backend Setup (Vercel/Local)

To run or deploy the secondary Python environment under `/backend`:

### 1. Instate a Virtual Environment
```bash
# Navigate to code
cd backend

# Establish and activate environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate

# Install requirements
pip install -r requirements.txt
```

### 2. Start Python server
```bash
# Spin up FastAPI uvicorn daemon
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
Open up your local browser to access Swagger documentation under: `http://localhost:8000/docs`

---

## 🌍 Cloud Deployment Guides

### GitHub Setup (Code Sync)
1. Initialize standard Git repository:
   ```bash
   git init
   git add .
   git commit -m "feat: initial release of AirSense AI atmospheric deck"
   ```
2. Link your preferred GitHub project and push:
   ```bash
   git remote add origin https://github.com/your-username/airsense-ai.git
   git branch -M main
   git push -u origin main
   ```

### Vercel Deployment Workflow (FastAPI Serverless + Front)
Because AirSense features both a Python API and static index frontend, Vercel allows serverless routing:

1. Create a `vercel.json` file in root mapping endpoints:
   ```json
   {
     "rewrites": [
       { "source": "/api/(.*)", "destination": "backend/main.py" },
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```
2. Install the Vercel tool and trigger deploy:
   ```bash
   npm install -g vercel
   vercel login
   vercel
   ```
3. Set your custom environment secrets (like `GEMINI_API_KEY`) within the Vercel dashboard.

---

## 🩺 Clinical Classifications

AirSense maps air particulate density categories to standard US EPA definitions:

| AQI Band | Classification | Primary Instruction | Protection Standard |
| :--- | :--- | :--- | :--- |
| **0 – 50** | Good / Healthy | Outdoors standard exercises are recommended | Open home ventilation loops |
| **51 – 100** | Moderate | Minor sensitive categories monitor tightness | Safe for general commutes |
| **101 – 150** | Unhealthy for Sensitive | Elders and pediatric groups limit direct exertion | Seal windows, close ventilation |
| **151 – 200** | Unhealthy | Limit prolonged outdoor cardiac cardio jogs | KN95 mask is strongly advised |
| **201 – 300** | Very Unhealthy | Shift all physical activities deep indoors | HEPA room purifiers inside |
| **301+** | Hazardous | Emergency breathing warnings for everyone | Fitted N95 respirator mandatory |
