# 🛡️ Sentinel AI – Multi-Agent Flood Prediction, Response & Emergency Coordination Platform

> **Capstone Project Deliverable**  
> **Tagline**: *"AI that predicts, understands, and coordinates disaster response before it's too late."*

---

## 📋 Table of Contents
1. [Source Code & Repository Overview](#1-source-code--repository-overview)
2. [Live Demonstration Script & Walkthrough](#2-live-demonstration-script--walkthrough)
3. [Setup & Installation Instructions](#3-setup--installation-instructions)
4. [System Architecture Diagram](#4-system-architecture-diagram)
5. [Prompt Design Documentation](#5-prompt-design-documentation)
6. [UI Screenshots & Key View Breakdown](#6-ui-screenshots--key-view-breakdown)
7. [Reflection, Lessons Learned & Future Roadmap](#7-reflection-lessons-learned--future-roadmap)

---

## 1. Source Code & Repository Overview

Sentinel AI is constructed as a modular full-stack web platform located at:
`c:\Users\HP\Desktop\sentinel-ai`

### Directory Structure:
```
sentinel-ai/
├── client/                      # Vite + React Frontend Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthBarrier.jsx            # Role Access Barrier (Citizen vs Agency)
│   │   │   ├── CitizenPortal.jsx          # Stage 1 Pre-Disaster & Stage 2 Post-Rain Reporting
│   │   │   ├── AgencyDashboard.jsx        # NEMA/SEMA Command Dashboard & Dispatch Queue
│   │   │   ├── CommandCenter.jsx          # Merged Command Panel + Persistent Reasoning Feed
│   │   │   ├── AgentOperationsRoom.jsx    # 8-Agent Network Topology & Rain Simulator
│   │   │   └── MapView.jsx                # Leaflet + Geoapify Dark Matter Vector Maps
│   │   ├── App.jsx                        # Main Application Container & Role State Routing
│   │   ├── main.jsx                       # Vite Entrypoint
│   │   └── index.css                      # Glassmorphic Dark Design System
│   └── vite.config.js                    # Vite Proxy Config pointing /api -> :5050
├── server/                      # Express Node.js Backend Server
│   ├── agents/
│   │   ├── weatherAgent.js               # Agent 1: Rain & Storm Vector Analytics
│   │   ├── visionAgent.js                # Agent 2: Multimodal Photo Depth & Hazard Parsing
│   │   ├── riskPredictionAgent.js        # Agent 3: Hydrological Spread Model
│   │   ├── communityImpactAgent.js       # Agent 4: Affected Population Census
│   │   ├── routeOptimizationAgent.js     # Agent 5: GIS Evacuation Pathfinder
│   │   ├── resourceAllocationAgent.js    # Agent 6: Rescue Assets & Shelter Allocator
│   │   ├── communicationAgent.js         # Agent 7: Multi-Lingual Broadcast (Eng, Pidgin, Yor, Hau)
│   │   └── decisionCoordinatorAgent.js   # Agent 8: Master Executive Synthesizer
│   ├── data/
│   │   └── regionsData.js                # Data store for 36 Nigerian States + FCT Abuja
│   └── index.js                          # Main Express Server & REST API Endpoints
├── .env.example                          # Sample Environment Variables
└── package.json                          # Main dependencies and scripts
```

---

## 2. Live Demonstration Script & Walkthrough

### **Phase 1: Portal Access Barrier & Role Protection (0:00 - 0:45)**
* **Step**: Open `http://localhost:5050` in browser.
* **Demonstrate**: The system displays the **AuthBarrier** landing screen. Show that citizens can enter the **Citizen Portal** with 1 click (no password friction), while emergency officials must authenticate with an agency passcode (`NEMA2026` or 1-click Quick Agency Auth).

### **Phase 2: Stage 1 - Pre-Disaster Early AI Prediction & Evacuation Routing (0:45 - 1:30)**
* **Step**: Inside Citizen Portal, select **Stage 1 (Pre-Disaster)**.
* **Demonstrate**: Select any state (e.g. *Lagos*, *Lokoja*, *Kano*, *Rivers*). Show the **AI Pre-Disaster Forecast Card** predicting a 88% flood surge 18 hours before heavy rainfall hits. Show the pre-calculated **Safe Evacuation Corridors** highlighted on the Geoapify dark GIS map.

### **Phase 3: Stage 2 - Post-Rain Ground Truth Photo Reporting & SOS (1:30 - 2:15)**
* **Step**: Switch to **Stage 2 (Post-Rain Reporting)**.
* **Demonstrate**: Select a flood photo and watch the **Vision AI Engine** analyze water depth (e.g. *Overhead / Submerged >1.5m*) and confidence (94%) live. Click **"1-TAP EMERGENCY SOS DISPATCH"** to broadcast high-priority rescue signals. Switch languages between English, Nigerian Pidgin, Yorùbá, and Hausa.

### **Phase 4: Stage 3 - Emergency Agency Command & 8-Agent Simulator (2:15 - 3:00)**
* **Step**: Switch to Agency Mode and enter **CommandCenter**.
* **Demonstrate**: Show live ground-truth citizen reports in the **AI Rescue Prioritization Queue**. Show the persistent **Live AI Reasoning Feed** streaming real-time agent logs. Click **"Expand Simulator & Agent Topology"**, adjust rainfall slider to `95 mm/hr`, and click **"RUN RAINFALL SIMULATION PIPELINE"** to watch all 8 autonomous agents collaborate in real time.

---

## 3. Setup & Installation Instructions

### Prerequisites:
* Node.js v18+ or v20+
* npm v9+

### Environment Configuration (`.env`):
Create `.env` in the root folder `c:\Users\HP\Desktop\sentinel-ai\.env`:
```env
PORT=5050

# Multimodal AI Keys
GEMINI_API_KEY=your_gemini_api_key_here
OPENAI_API_KEY=your_openai_api_key_here

# Live Weather Provider Key
OPENWEATHER_API_KEY=your_openweather_api_key_here

# Geoapify GIS Mapping & Geocoding Key
GEOAPIFY_API_KEY=your_geoapify_api_key_here
```

### Installation Steps:
```bash
# 1. Clone repository
git clone https://github.com/Bolar001/sentinel-Ai.git
cd sentinel-Ai

# 2. Install root dependencies
npm install

# 3. Install client frontend dependencies
cd client
npm install
cd ..

# 4. Build client static production bundle
npm run build --prefix client

# 5. Start Express server
node server/index.js
```

Access application at: `http://localhost:5050`

---

## 4. System Architecture Diagram

```mermaid
graph TD
    subgraph External Sensors & Data Feeds
        W[OpenWeather API]
        G[Geoapify GIS Maps & Tiles]
        C[Citizen Photo & GPS Reports]
    end

    subgraph Access Barrier & Security
        AB[AuthBarrier: Role Switcher]
        CP[Citizen Emergency Portal]
        CC[Agency Command Center]
    end

    subgraph 8-Agent Autonomous AI Engine
        WI[1. Weather Intelligence Agent]
        VA[2. Vision Analysis Agent]
        RP[3. Risk Prediction Agent]
        CI[4. Community Impact Agent]
        RO[5. Route Optimization Agent]
        RA[6. Resource Allocation Agent]
        CM[7. Communication Agent]
        DC[8. Decision Coordinator Agent]
    end

    W --> WI
    G --> RO
    C --> VA

    AB -->|Public Access| CP
    AB -->|Agency Auth: NEMA2026| CC

    CP -->|Pre-Disaster| WI
    CP -->|Post-Rain Reports| VA

    WI --> RP
    VA --> DC
    RP --> CI
    CI --> DC
    DC --> RO
    DC --> RA
    DC --> CM

    CM -->|Multi-lingual Alerts| CP
    DC -->|Master Actions & Logs| CC
    RA -->|Dispatch & Shelter Matrix| CC
```

---

## 5. Prompt Design Documentation

Sentinel AI uses structured system prompts across its multi-agent pipeline:

### 1. Vision Analysis Agent Prompt (Multimodal Image Depth & Hazard Extraction)
```text
System Prompt: You are Sentinel AI Multimodal Vision Specialist.
Task: Analyze the provided flood incident photograph.
Output Requirements:
1. Verification Status: Determine if the image shows genuine active inundation (VERIFIED_GENUINE_FLOOD / REQUIRES_MANUAL_REVIEW).
2. Water Depth Estimation: Classify into Ankle Deep (~0.15m), Knee-Deep (~0.5m), Waist Deep (~0.8m), or Overhead / Submerged (>1.5m).
3. Hazard Detection: Identify submerged vehicles, blocked roadways, structural cracks, and electrocution hazards from submerged power poles.
4. Confidence Score: Provide numerical confidence (0.0 to 1.0).
```

### 2. Communication Agent Multi-lingual Translation Prompt
```text
System Prompt: You are Sentinel Emergency Communications Specialist.
Task: Generate high-urgency public flood safety advisories in four languages based on the alert tier.
Languages Required:
- English: Formal, clear emergency instructions.
- Nigerian Pidgin: High-impact local pidgin vernacular ("Danger dey for area! Move go high ground!").
- Yorùbá: Culturally resonant Yoruba warning ("Ile tẹẹsi ewu nla! Pa ina mọnamọna...").
- Hausa: Clear Hausa emergency advice ("Hadarin ambaliyar ruwa! Kashe wutar lantarki...").
```

### 3. Master Decision Coordinator Agent Prompt
```text
System Prompt: You are the Executive Master Disaster Orchestrator for NEMA/SEMA.
Task: Synthesize intelligence outputs from Weather, Vision, Risk, Impact, Route, and Resource agents.
Output: Construct a numbered, prioritized executive action plan specifying category, assigned agent, target sector, and action priority.
```

---

## 6. UI Screenshots & Key View Breakdown

| View Name | Primary Responsibilities | Key UI Elements |
|---|---|---|
| **Role Access Barrier (`AuthBarrier.jsx`)** | Security & role isolation between citizens & agency officials | 2-Card Portal selector, NEMA agency dropdown, passcode input (`NEMA2026`), 1-click Quick Auth |
| **Stage 1 Citizen Portal (`CitizenPortal.jsx`)** | Pre-disaster prediction & safe pre-evacuation routing | 24-48h AI forecast card, high-ground shelter list, safe route GIS overlay, multi-lingual advisories |
| **Stage 2 Citizen Portal (`CitizenPortal.jsx`)** | Post-rain ground-truth reporting & emergency SOS | Photo upload, Vision AI live depth preview, depth selector, 1-tap SOS button, verified incident map |
| **Agency Command Center (`CommandCenter.jsx`)** | Agency incident monitoring, rescue queue & live reasoning | NEMA metrics, AI rescue queue, Vision AI diagnostic detail, rescue squad dispatch buttons, shelter matrix |
| **Multi-Agent Ops Room (`AgentOperationsRoom.jsx`)** | Autonomous multi-agent simulation & topology | 8-agent topology network, rainfall slider (20-130 mm/hr), step-by-step reasoning log stream, master executive report |

---

## 7. Reflection, Lessons Learned & Future Roadmap

### **Technical Challenges & Lessons Learned**:
1. **Multimodal Vision Diagnostics**: Standard object detectors struggled with murky water depth estimation. By combining computer vision feature extraction with prompt contextualization (e.g., detecting car door handles submerged vs roof lines), depth accuracy improved significantly.
2. **Real-time Inter-Agent Communication**: Coordinating 8 independent agents required strict schema normalization to ensure data passed seamlessly from Weather -> Risk -> Impact -> Resource -> Coordinator.
3. **Geospatial Route Pathfinding**: Ensuring emergency vehicles avoid active flood polygons required dynamic GIS waypoint filtering using Geoapify Dark Matter maps.

### **Future Enhancement Roadmap**:
* **IoT Hardware Integration**: Connecting physical LoRaWAN / ESP32 ultrasonic water-level sensors placed on major Nigerian river bridges (Lokoja Confluence & Lekki Canals) for live telemetry.
* **Drone Aerial Mapping**: Ingesting real-time drone video streams for post-disaster automated structural damage assessment.
* **Offline SMS & WhatsApp Bot**: Integrating Termii / Twilio SMS gateways and WhatsApp chat reporting for citizens without internet connectivity during power outages.
* **Database Scaling**: Upgrading in-memory stores to persistent **PostgreSQL + PostGIS** for nationwide spatial queries across millions of historical flood records.
