<div align="center">
<img src="banner.svg" alt="Trikala" width="720"/>
</div>

# TRIKALA — Intelligent Road Safety & Collision Prevention Platform

**SEE THE DANGER. PREVENT THE ACCIDENT.**

A Proactive Road Safety Intelligence Platform for Pedestrians, Drivers, and Emergency Responders.

Built for **IIT Madras CoERS & RBG Labs Road Safety Hackathon 2027**

**Theme:** Protecting Two-Wheeler Riders and Pedestrians

[Live Demo](https://trikalaaa.vercel.app/) · [GitHub Repository](https://github.com/laxmangaidhankar/trikala/) · [Demo Video](https://drive.google.com/file/d/1KbTimsFD1SLkV0YkkwGpqr531vpFGmR9/view?usp=sharing) · [Pitch Deck](https://drive.google.com/file/d/1hCc4xLzlQCmfZTRAbxGJcKGSXHKmWGdB/view?usp=sharing)

---

## Table of Contents

1. [Problem Statement](#1-problem-statement)
2. [Solution Overview](#2-solution-overview)
3. [How TRIKALA Works](#3-how-trikala-works)
4. [System Architecture](#4-system-architecture)
5. [Core Features](#5-core-features)
6. [Technology Stack](#6-technology-stack)
7. [Collision Detection & Risk Intelligence](#7-collision-detection--risk-intelligence)
8. [Smart Crossing & Live Traffic](#8-smart-crossing--live-traffic)
9. [Emergency Response System](#9-emergency-response-system)
10. [Database Design](#10-database-design)
11. [Installation & Setup](#11-installation--setup)
12. [Demonstration Scenarios](#12-demonstration-scenarios)
13. [Security & Privacy](#13-security--privacy)
14. [Limitations & Future Scope](#14-limitations--future-scope)
15. [Team](#15-team)

---

# 1. Problem Statement

Road accidents remain one of India's most significant public safety challenges.

According to MoRTH's 2024 road accident report:

- Two-wheeler occupants accounted for 46.2% of road fatalities.
- Pedestrians accounted for 20.6% of road fatalities.
- People aged 18–45 accounted for 66.1% of road deaths.

Together, two-wheeler occupants and pedestrians represent more than two-thirds of road fatalities.

### The fundamental problem

Most existing road safety systems focus on what happens **after an accident occurs**, rather than preventing dangerous situations before they become accidents.

Consider these situations:

**1. Dangerous Road Crossings**

A pedestrian attempts to cross a busy highway. Multiple vehicles approach from different directions, but the pedestrian has no reliable information about approaching traffic or collision risk.

**2. Vehicle-to-Vehicle Collisions**

A car suddenly brakes, a motorcycle approaches from behind, or a vehicle enters another vehicle's path. Drivers may not have enough time to react.

**3. Blind Spots and Low Visibility**

Nighttime driving, rain, sharp turns, and poorly illuminated roads increase the likelihood of collisions, especially for two-wheeler riders.

**4. Delayed Emergency Response**

When an accident happens, nearby responders and emergency services may not receive information quickly enough to coordinate assistance.

### The missing layer

India needs a connected, proactive safety system that can:

- Identify potentially dangerous road situations.
- Alert pedestrians and drivers before collisions.
- Share real-time road hazards.
- Improve visibility of nearby traffic.
- Trigger emergency communication when accidents occur.

TRIKALA addresses this gap through a software-based, real-time road safety intelligence platform.

---

# 2. Solution Overview

**TRIKALA (त्रिकाल)** is a proactive road safety platform that connects pedestrians, vehicle drivers, and road safety intelligence through a unified mobile and web ecosystem.

Instead of simply recording accidents, TRIKALA focuses on identifying potential risks and communicating warnings before an accident happens.

The platform consists of three major safety modules:

| Module | Purpose |
|---|---|
| VehicleGuard | Identifies potential vehicle-to-vehicle collision risks and warns drivers. |
| PedestrianGuard | Helps pedestrians understand nearby traffic conditions and crossing risks. |
| EmergencyGuard | Enables emergency alerts, accident reporting, and responder coordination. |

### The TRIKALA approach

**Detect → Analyze → Predict → Alert → Respond**

1. Detect nearby vehicles, pedestrians, and reported road hazards.
2. Analyze location, movement, direction, and road conditions.
3. Estimate potential collision risks.
4. Deliver timely audio and visual warnings.
5. Initiate emergency communication when necessary.

### Target Users

- Pedestrians crossing busy roads.
- Two-wheeler riders.
- Car and commercial vehicle drivers.
- Emergency responders.
- Road safety authorities.
- Traffic management teams.

### Design Philosophy

TRIKALA is designed as a software-first solution that uses existing smartphones and web infrastructure instead of requiring expensive dedicated hardware for its initial prototype.

---

# 3. How TRIKALA Works

TRIKALA creates a connected safety environment using location intelligence and real-time communication.

### 3.1 Pedestrian Safety Workflow

1. A pedestrian opens TRIKALA and activates Pedestrian Mode.
2. The application obtains the user's location with permission.
3. Nearby participating vehicles and available road-risk information are displayed.
4. The risk engine evaluates approaching traffic using available location and movement information.
5. When a potentially dangerous crossing situation is identified, the application generates an alert.
6. The pedestrian receives visual and audio warnings to help make a safer crossing decision.

### 3.2 Driver Safety Workflow

1. A driver activates Driver Mode.
2. The application begins sharing permitted location and movement information.
3. The backend receives location updates from participating devices.
4. The collision-risk engine evaluates proximity, direction, and relative movement.
5. Potential collision situations generate risk notifications.
6. Drivers receive warnings through the mobile interface.

### 3.3 Emergency Response Workflow

1. An accident or emergency is reported or detected through an available detection mechanism.
2. An incident record is generated.
3. The platform captures available location and incident information.
4. Nearby participating users can receive relevant hazard notifications.
5. Emergency communication can be initiated through the SOS workflow.

**Important:** The current prototype demonstrates software-based risk analysis and simulated accident scenarios. Smartphone-only participation does not provide visibility into every vehicle on the road.

---

# 4. System Architecture

TRIKALA follows a modular architecture consisting of a mobile application, web dashboard, backend services, real-time communication infrastructure, and geospatial data storage.

### 4.1 High-Level Architecture

```mermaid
flowchart TD
    A[TRIKALA Android Application] --> B[Backend API Gateway]
    C[TRIKALA Web Dashboard] --> B

    B --> D[Authentication Service]
    B --> E[Location Tracking Service]
    B --> F[Road Risk Engine]
    B --> G[Emergency Management]

    E --> H[Socket.IO Real-Time Engine]
    F --> H
    G --> H

    H --> I[PostgreSQL + PostGIS]
    H --> J[Redis Cache]

    H --> K[Pedestrian Alerts]
    H --> L[Driver Alerts]
    H --> M[Traffic Dashboard]
    H --> N[Emergency Notifications]
```

### 4.2 Main Components

| Component | Responsibility |
|---|---|
| Android Application | Driver and pedestrian safety interface. |
| Web Dashboard | Real-time monitoring and road safety visualization. |
| API Gateway | Handles application requests and authentication. |
| Location Service | Processes permitted GPS updates. |
| Risk Engine | Evaluates potential collision situations. |
| Socket.IO Engine | Distributes real-time updates. |
| PostgreSQL | Stores users, incidents, and road hazard information. |
| PostGIS | Supports geospatial queries. |
| Redis | Supports temporary location and session data. |

### 4.3 Architecture Principles

- Modular backend services.
- Real-time communication.
- Location-aware processing.
- Mobile-first design.
- Scalable geospatial infrastructure.
- Privacy-conscious data handling.

---

# 5. Core Features

## 5.1 VehicleGuard — Intelligent Driver Safety

VehicleGuard focuses on reducing vehicle-to-vehicle collision risks.

Key capabilities:

- Real-time location sharing between participating users.
- Nearby vehicle visualization.
- Relative movement and proximity analysis.
- Potential collision-risk estimation.
- Audio and visual warning notifications.
- Road hazard awareness.

The goal is to give drivers additional awareness of nearby participating vehicles and potentially dangerous situations.

## 5.2 PedestrianGuard — Smart Crossing Intelligence

PedestrianGuard focuses on protecting pedestrians at dangerous road crossings.

Key capabilities:

- Dedicated pedestrian mode.
- Nearby vehicle visibility.
- Crossing-risk estimation.
- Direction and proximity awareness.
- Visual crossing warnings.
- Audio alerts.
- Location-based safety information.

The Smart Crossing interface provides a dedicated view of nearby traffic and crossing-related risk information.

## 5.3 EmergencyGuard — Emergency Communication

EmergencyGuard focuses on improving communication during road emergencies.

Key capabilities:

- Emergency SOS functionality.
- Accident reporting.
- GPS-based incident location.
- Emergency notification workflow.
- Nearby hazard broadcasting.
- Incident information for the web dashboard.

## 5.4 Road Hazard Intelligence

The platform supports sharing information about dangerous road conditions.

Examples include:

- Accidents.
- Potholes.
- Road blockages.
- Unsafe intersections.
- Poor visibility.
- Traffic congestion.
- Dangerous crossing areas.

Reported hazards can be shared with relevant users through the real-time communication layer.

---

# 6. Technology Stack

TRIKALA uses a modern application and backend architecture.

| Layer | Technology |
|---|---|
| Android Application | Java, XML, Android SDK |
| Android Architecture | MVVM |
| Web Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Real-Time Communication | Socket.IO |
| Database | PostgreSQL |
| Geospatial Database | PostGIS |
| Caching | Redis |
| Maps | OpenStreetMap, Leaflet |
| Location | Android Fused Location Provider / Geolocation API |
| API Communication | REST APIs |
| HTTP Client | Retrofit / OkHttp |
| Version Control | Git & GitHub |

*The technology list describes the intended application architecture; individual integrations should be marked according to their implementation status in the repository.*

---

# 7. Collision Detection & Risk Intelligence

The central intelligence layer of TRIKALA is its collision-risk evaluation engine.

The objective is to identify potentially dangerous interactions between road users using available location and movement information.

### 7.1 Location-Based Risk Analysis

The system can consider:

- Current GPS coordinates.
- Vehicle speed.
- Direction of movement.
- Distance between participating users.
- Relative movement.
- Road crossing context.

### 7.2 Time-to-Collision Estimation

A simplified time-to-collision model can estimate how quickly two approaching road users may reach the same position.

For a simplified closing-motion scenario:

\[
TTC = \frac{d}{v_{relative}}
\]

Where:

- \(d\) = Distance between road users.
- \(v_{relative}\) = Relative closing speed.

A lower TTC can indicate a more urgent potential collision situation.

This simplified model requires appropriate trajectory and direction checks before it can be used for real-world safety decisions.

### 7.3 Risk Classification

| Risk Level | Interpretation | System Response |
|---|---|---|
| Low | No immediate predicted conflict | Normal monitoring |
| Medium | Potentially unsafe proximity | Caution notification |
| High | Potential collision situation | Immediate warning |
| Critical | Imminent simulated collision scenario | High-priority audio and visual alert |

These classifications are intended for prototype risk visualization and must be calibrated and validated before real-world deployment.

### 7.4 Important Safety Principle

TRIKALA is not a certified autonomous driving or collision-avoidance system.

Its warnings are supplementary information and must never replace driver attention, traffic rules, or established road safety practices.

---

# 8. Smart Crossing & Live Traffic

The Smart Crossing and Live Traffic interfaces are two important parts of the TRIKALA ecosystem.

### 8.1 Smart Crossing

The Smart Crossing page provides pedestrians with an overview of nearby participating traffic.

Expected information includes:

- Current pedestrian location.
- Nearby participating vehicles.
- Vehicle direction.
- Approximate distance.
- Available speed information.
- Crossing risk level.
- Safety alerts.

The interface helps users understand potentially dangerous crossing situations before deciding to cross.

### 8.2 Live Traffic Dashboard

The Live Traffic interface provides a real-time visualization of road activity.

It includes:

- Interactive road map.
- Available participating vehicle locations.
- Traffic and congestion visualization.
- Reported accident locations.
- Road hazard markers.
- High-risk road segments.
- Emergency incident markers.

### 8.3 Web Dashboard

The TRIKALA web dashboard acts as the central monitoring interface.

It is designed to provide:

- Overall road safety statistics.
- Active incident information.
- Live traffic visualization.
- Nearby vehicle activity.
- Road hazard information.
- Emergency alerts.
- Risk zone monitoring.

The dashboard can also provide a demonstration environment for hackathon judges to explore simulated road scenarios.

---

# 9. Emergency Response System

An effective road safety system must address both accident prevention and post-accident response.

TRIKALA incorporates an EmergencyGuard workflow to connect incident reporting with location-based emergency communication.

### Emergency Workflow

```mermaid
flowchart TD
    A[Accident Reported or Detection Triggered]
    A --> B[Create Incident Record]
    B --> C[Capture Available GPS Location]
    C --> D[Notify Relevant Users]
    D --> E[Display Incident on Dashboard]
    E --> F[Initiate Emergency Communication]
    F --> G[Incident Status Tracking]
```

### Emergency Information

An incident record can contain:

- Incident ID.
- GPS coordinates.
- Incident category.
- Report timestamp.
- Available severity information.
- Reporting user.
- Incident status.

The platform is designed to support communication with existing emergency services rather than replace official emergency dispatch systems.

---

# 10. Database Design

TRIKALA uses PostgreSQL with PostGIS to support structured data and geospatial operations.

### Core Entities

| Table | Purpose |
|---|---|
| users | User registration and profile information. |
| vehicles | Vehicle information associated with users. |
| live_locations | Available location updates. |
| incidents | Accident and emergency records. |
| road_hazards | Reported road hazards. |
| risk_events | Generated collision-risk events. |
| notifications | User alert history. |
| emergency_requests | SOS and emergency requests. |

### Simplified Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ VEHICLES : owns
    USERS ||--o{ LIVE_LOCATIONS : shares
    USERS ||--o{ INCIDENTS : reports
    USERS ||--o{ ROAD_HAZARDS : submits
    USERS ||--o{ NOTIFICATIONS : receives
    VEHICLES ||--o{ LIVE_LOCATIONS : generates
    INCIDENTS ||--o{ RISK_EVENTS : produces
    USERS ||--o{ EMERGENCY_REQUESTS : initiates

    USERS {
        uuid id PK
        string name
        string email
        string password_hash
        string user_role
    }

    VEHICLES {
        uuid id PK
        uuid user_id FK
        string vehicle_type
        string registration_number
    }

    LIVE_LOCATIONS {
        uuid id PK
        uuid user_id FK
        geometry location
        float speed
        float heading
        timestamp recorded_at
    }

    INCIDENTS {
        uuid id PK
        uuid user_id FK
        geometry location
        string incident_type
        string status
        timestamp created_at
    }

    ROAD_HAZARDS {
        uuid id PK
        uuid user_id FK
        geometry location
        string hazard_type
        string description
    }

    RISK_EVENTS {
        uuid id PK
        uuid incident_id FK
        string risk_level
        float estimated_ttc
        timestamp created_at
    }

    NOTIFICATIONS {
        uuid id PK
        uuid user_id FK
        string message
        string notification_type
        boolean is_read
    }

    EMERGENCY_REQUESTS {
        uuid id PK
        uuid user_id FK
        geometry location
        string status
        timestamp created_at
    }
```

*This is a conceptual database model; the final schema should reflect the migrations actually implemented in the repository.*

---

# 11. Installation & Setup

## Prerequisites

Install the following tools:

- Node.js 20+
- npm
- PostgreSQL
- Redis
- Android Studio
- Java JDK
- Git

## Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TRIKALA
```

## Step 2: Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000

DATABASE_URL=postgresql://postgres:password@localhost:5432/trikala

REDIS_URL=redis://localhost:6379

JWT_SECRET=your_secret_key

NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

## Step 3: Configure the Web Dashboard

```bash
cd frontend
npm install
npm run dev
```

## Step 4: Configure the Android Application

1. Open Android Studio.
2. Select Open Project.
3. Navigate to the Android application directory.
4. Allow Gradle synchronization.
5. Configure the backend API base URL.
6. Run the application on an emulator or physical Android device.

## Step 5: Verify the Application

Verify the following workflows:

- User registration and login.
- Location permission handling.
- Driver and pedestrian modes.
- Nearby user visualization.
- Real-time location updates.
- Smart Crossing simulation.
- Collision-risk notifications.
- Emergency reporting.
- Web dashboard synchronization.

*Directory names, environment variables, and commands should be adjusted to match the actual repository.*

---

# 12. Demonstration Scenarios

TRIKALA includes demonstration scenarios designed to explain the platform's real-world application.

### Scenario 01 — Smart Pedestrian Crossing

**Problem:** A pedestrian attempts to cross a busy road while vehicles approach.

**Demonstration:**

1. Activate Pedestrian Mode.
2. Display nearby participating vehicles.
3. Simulate approaching traffic.
4. Calculate crossing risk.
5. Generate an audio and visual warning.

**Expected Outcome:** Demonstrate how location-based traffic awareness can help pedestrians recognize potentially dangerous crossing conditions.

### Scenario 02 — Vehicle-to-Vehicle Collision Risk

**Problem:** Two vehicles approach a potentially conflicting path.

**Demonstration:**

1. Activate Driver Mode on participating devices.
2. Simulate vehicle movement.
3. Calculate relative distance and movement.
4. Estimate time-to-collision.
5. Generate a warning when the configured risk threshold is reached.

**Expected Outcome:** Demonstrate early collision-risk communication between participating road users.

### Scenario 03 — Navale Bridge Accident-Risk Simulation

**Problem:** A dangerous traffic situation develops on a high-risk road stretch.

**Demonstration:**

1. Open the live traffic dashboard.
2. Select the Navale Bridge demonstration scenario.
3. Simulate vehicle movement and road conditions.
4. Display the developing risk situation.
5. Generate relevant alerts.
6. Demonstrate the emergency communication workflow.

**Expected Outcome:** Show how TRIKALA can connect road users, risk information, and emergency communication in one platform.

### Scenario 04 — Emergency Alert

**Problem:** A road accident is reported.

**Demonstration:**

1. Trigger an emergency report.
2. Capture the available location.
3. Create an incident record.
4. Broadcast relevant notifications.
5. Display the incident on the web dashboard.

**Expected Outcome:** Demonstrate a connected emergency information workflow.

---

# 13. Security & Privacy

TRIKALA uses a privacy-conscious architecture for location-based road safety.

Key principles:

- User authentication.
- Password hashing.
- Permission-based location access.
- Secure API communication over HTTPS in deployment.
- Restricted access to sensitive user information.
- Controlled real-time location sharing.
- Appropriate retention of incident and location records.
- Validation of incoming API requests.

### Location Privacy

Location information is sensitive.

TRIKALA should collect only the information required for its safety functionality and provide clear controls over location-sharing permissions.

The platform must not expose a user's live location to unauthorized users.

---

# 14. Limitations & Future Scope

TRIKALA is currently a software-focused prototype.

Its current capabilities should be evaluated separately from future integrations.

### Current Prototype Scope

- Mobile-first road safety application.
- Driver and pedestrian interfaces.
- Location-based user visualization.
- Smart Crossing interface.
- Live traffic dashboard.
- Road hazard reporting.
- Simulated collision-risk scenarios.
- Audio and visual alerts.
- Emergency reporting workflow.

### Known Limitations

1. Smartphone-based location sharing cannot track vehicles that are not participating in the platform.
2. GPS accuracy can vary depending on device quality and environmental conditions.
3. Collision-risk estimation depends on the accuracy and frequency of location updates.
4. Smartphone sensors alone cannot reliably diagnose vehicle brake failures or mechanical faults.
5. Simulated collision scenarios do not establish real-world collision prediction accuracy.
6. Production deployment requires field validation, safety testing, and integration with relevant authorities.

### Future Roadmap

| Phase | Planned Development |
|---|---|
| Phase 1 | Complete mobile application and web dashboard. |
| Phase 2 | Improve collision-risk prediction and location accuracy. |
| Phase 3 | Integrate AIS-140 vehicle tracking infrastructure. |
| Phase 4 | Explore roadside camera and computer vision integration. |
| Phase 5 | Integrate traffic signal and intelligent transportation systems. |
| Phase 6 | Connect emergency response and government road safety infrastructure. |
| Phase 7 | Conduct controlled field trials and safety validation. |

### Long-Term Vision

TRIKALA aims to evolve into a connected road safety intelligence ecosystem where vehicles, pedestrians, infrastructure, and emergency responders can share relevant safety information.

The ultimate objective is simple:

**Prevent accidents before they happen. Save lives when prevention fails.**

---

# 15. Team

**Team:** NITISHASHTRA

**Institution:** Pune Institute of Computer Technology (PICT), Pune, Maharashtra, India.

| Member | Role | Responsibility |
|---|---|---|
| Laxman Gaidhankar | Android Development | Mobile application and user experience. |

### Hackathon

**IIT Madras CoERS & RBG Labs Road Safety Hackathon 2027**

**Theme:** Protecting Two-Wheeler Riders and Pedestrians.

**Project:** TRIKALA — Intelligent Road Safety & Collision Prevention Platform.

---

# Project Links

| Resource | Link |
|---|---|
| Live Web Dashboard | [Open TRIKALA](YOUR_LIVE_DEMO_URL) |
| GitHub Repository | [View Source Code](YOUR_GITHUB_URL) |
| Android Application | [Download Application](YOUR_APK_URL) |
| Demo Video | [Watch Demonstration](YOUR_VIDEO_URL) |
| Pitch Deck | [View Presentation](YOUR_PITCH_DECK_URL) |

---

# License

This project is developed for the IIT Madras CoERS & RBG Labs Road Safety Hackathon 2027.

[Specify your chosen open-source license here.]

---

<div align="center">

**TRIKALA (त्रिकलa)**

### SEE THE DANGER. PREVENT THE ACCIDENT.

Building safer roads through connected intelligence.

**Technology for safer journeys. Intelligence for saving lives.**

</div>
