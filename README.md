# 🛡️ TravelGuard AI — Intelligent Travel Disruption Recovery Engine

> **Hackathon Challenge:** Travel Disruption Recovery Engine — Intelligent Travel Resilience

**TravelGuard AI** is a production-grade full-stack travel resilience engine that maps entire itineraries as interconnected dependency graphs (DAGs), simulates real-world delays and cancellations, computes cascading ripple impacts across connected bookings, evaluates cancellation/refund policies deterministically, and synthesizes 3 optimized recovery strategies with one-click live itinerary execution.

---

## ⚡ Core Features & User Flow

1. **User Authentication & Traveler Profile**:
   - **Signup Page (`/signup`)**: Requires comprehensive personal details (Full Legal Name, Username, Email, Phone Number, Nationality, Passport / National Travel ID, Emergency Contact Name & Phone, Frequent Flyer Program & Membership ID, Password).
   - **Login Page (`/login`)**: Supports Username or Email along with Password, remember-me session persistence, and a 1-Click Demo Login for hackathon judging convenience.
   - **Profile Page (`/profile`)**: Manage personal travel identity, document IDs, and airline loyalty benefits.
2. **Complete Itinerary Visual Timeline**: Visual timeline with color-coded status badges (`SAFE`, `AT_RISK`, `DISRUPTED`, `ALTERNATIVE`), connection buffer margins, and policy descriptions.
3. **Disruption Simulator**: Trigger delays (15m, 30m, 1h, 2h, 3h, 6h, custom) or cancellations on flights, trains, transfers, or hotel stays.
4. **Animated Ripple-Effect Engine ("WOW Factor")**: Visual shockwave cascade demonstrating:
   $$\text{Flight Delayed} \longrightarrow \text{Transfer Missed} \longrightarrow \text{Hotel Late Check-in} \longrightarrow \text{Activity Risk}$$
5. **Deterministic Refund Engine**: Evaluates cancellation deadlines, partial percentage refunds, carrier credits, and non-refundable penalties.
6. **Multi-Plan AI Recovery Generator**:
   - **Plan A — Lowest Cost**: Rebooks to scheduled shuttle (+₹650), shifts flexible activity slot, net additional cost: ₹1,850.
   - **Plan B — Fastest & Max Preservation (Recommended)**: Priority VIP transfer on landing (+₹2,400), locks digital key, preserves 100% of all 4/4 activities, net time lost: only 30m.
   - **Plan C — Maximum Refund**: Cancels missed transfer for 100% refund (+₹3,200), switches to high-speed metro (₹1,200), netting positive cash recovery!
7. **Side-by-Side Comparison Matrix**: Full technical breakdown across cost, refund, time lost, preserved activities, hotel impact, transport impact, risk, and convenience score.
8. **One-Click Recovery Application**: Updates live timeline, recalibrates trip resilience scores, and triggers celebratory confetti.
9. **Interactive Dark Route Map**: Geospatial visualization of airports, stations, hotel nodes, and glowing disrupted trajectories.
10. **Contextual AI Travel Assistant**: Conversational agent aware of the live itinerary, active delays, and policy refund rules (supports Google Gemini API or intelligent heuristic reasoning fallback).
11. **Trip Resilience Score (0–100)**: Evaluates Dependencies (25%), Time Buffers (30%), Cancellation Flexibility (25%), and Alternative Availability (20%).


---

## 🚀 Quickstart & Running the Application

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm run start
```

---

## 🏗️ Tech Stack & Architecture

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide React, Framer Motion, Recharts, Canvas Confetti.
- **Design System**: Futuristic Dark Palette (`#050509`, `#0D0D14`, `#E50920`, `#FF3045`, `#22C55E`, `#F59E0B`, `#EF4444`), Glassmorphism, Glowing Badges.
- **Backend**: Next.js API Routes (`/api/trips`, `/api/disruptions/simulate`, `/api/recovery-plans/apply`, `/api/assistant/chat`).
- **Core Engines**:
  - `src/lib/engine/dependency-engine.ts` (DAG solver & buffer calculations)
  - `src/lib/engine/impact-engine.ts` (Ripple effect propagator)
  - `src/lib/engine/refund-engine.ts` (Cancellation policy rule evaluator)
  - `src/lib/engine/recovery-engine.ts` (Multi-plan recovery synthesizer)
  - `src/lib/engine/resilience-engine.ts` (0–100 Resilience Scorer)
  - `src/lib/engine/assistant-engine.ts` (Context-aware AI conversational assistant)

---

## 🌟 Hackathon Demo Walkthrough

1. Go to the home page at [http://localhost:3000](http://localhost:3000) or click **"Try Disruption Simulator"**.
2. Open the primary demo trip: **European Summer Escape** (`/trips/trip-europe-2026`).
3. Click the prominent red button: **"Simulate 3h Flight Delay (Primary Demo)"**.
4. Watch the animated ripple cascade:
   - **Flight AI 204** lands at 21:00 instead of 18:00
   - **Airport Transfer** marked **MISSED** (18:30 pickup window lapsed)
   - **Hotel Check-in** marked **LATE CHECK-IN**
   - **Louvre Museum VIP Tour** marked **AT RISK**
5. Examine the 3 recovery plans generated (Plan A, Plan B Recommended, Plan C).
6. Compare metrics in the side-by-side table.
7. Click **"Apply Plan B"**.
8. Observe the timeline update instantly with the new VIP express chauffeur, preserved Louvre tickets, updated resilience score, and saved journey time!
