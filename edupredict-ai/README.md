# EduPredict AI — Student Academic Performance Prediction System

A 100% frontend-only React + Tailwind CSS decision-support application for academic performance estimation, risk stratification, what-if intervention simulation, and CRISP-DM / ML benchmark inspection.

## Features
- **100% Client-Side & Offline-Ready**: Zero backend, zero API calls, persistent `localStorage` state with one-click **Reset Mock Data**.
- **Exact Deterministic Scoring Engine**:
  - `Predicted Score = (Attendance * 0.20) + (Previous Score * 0.30) + (Assignment Score * 0.15) + ((Study Hours / 24) * 100 * 0.15) + (Participation * 0.20)`
  - Performance Tiers: Excellent (85–100), Good (70–84), Average (50–69), Fair (40–49), Poor (0–39)
  - Risk Tiers: Low Risk (60–100), Moderate Risk (40–59), High Risk (0–39)
  - Input Completeness Confidence Score (`20 + 30 + 15 + 15 + 20 = 100%`)
- **Simulated Role Switcher**: Switch between **Lecturer**, **Academic Adviser**, and **Admin** to preview role-specific guidance and permissions.
- **Four Complete Views**:
  1. **Dashboard**: KPI metrics, interactive SVG/CSS distribution charts, and Early-Intervention Watchlist.
  2. **Students**: Search, filter by department/risk/year, pagination, and full CRUD modal with strict validation (cascade deletes predictions on student removal).
  3. **Predictions**: Student selector or custom input mode, weighted contribution breakdown, live What-If intervention sliders, and persistent prediction history.
  4. **Methodology & ML Benchmark**: Interactive CRISP-DM pipeline explorer, clear architectural distinction between the heuristic scoring formula and ML classifiers, and interactive model benchmark comparator (Logistic Regression, Decision Tree, Random Forest) with confusion matrices.

## Getting Started

1. Extract the folder and open a terminal inside `edupredict-ai`:
   ```bash
   cd edupredict-ai
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL printed in your terminal (typically `http://localhost:5173`).
